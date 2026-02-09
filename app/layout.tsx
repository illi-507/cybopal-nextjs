import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
    title: "Klaviyo Test",
    description: "Simple Klaviyo form test",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <Script
                    id="klaviyo-perf"
                    strategy="beforeInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `
              window.__klaviyoStart = performance.now();
              window.__klaviyoFormTimes = {};
              var formIds = ['TQukzn', 'YanyUp', 'StNbGd', 'SHwSjN', 'RmF6gM'];
              var remaining = new Set(formIds);
              new MutationObserver(function(mutations, observer) {
                remaining.forEach(function(id) {
                  var el = document.querySelector('.klaviyo-form-' + id);
                  if (el && el.children.length > 0) {
                    var ms = (performance.now() - window.__klaviyoStart).toFixed(0);
                    window.__klaviyoFormTimes[id] = ms;
                    console.log('Klaviyo form ' + id + ' loaded in ' + ms + 'ms');
                    remaining.delete(id);
                    window.dispatchEvent(new CustomEvent('klaviyo-form-loaded', { detail: { id: id, ms: ms } }));
                  }
                });
                if (remaining.size === 0) observer.disconnect();
              }).observe(document.documentElement, { childList: true, subtree: true });
            `,
                    }}
                />
                <Script
                    id="klaviyo-init"
                    strategy="beforeInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `window._klOnsite=window._klOnsite||[];window._klOnsite.push(["openForm","TQukzn"]);`,
                    }}
                />
                <Script
                    src="https://static.klaviyo.com/onsite/js/klaviyo.js?company_id=YwabkH"
                    strategy="beforeInteractive"
                />
            </head>
            <body>
                {children}
            </body>
        </html>
    );
}
