"use client";

import { useEffect, useState } from "react";

const FORM_IDS = ["TQukzn", "YanyUp", "StNbGd", "SHwSjN", "RmF6gM"];

export default function KlaviyoLoadTimes() {
    const [times, setTimes] = useState<Record<string, string>>({});

    useEffect(() => {
        // Pick up any forms that already loaded before this component mounted
        const existing = (window as any).__klaviyoFormTimes;
        if (existing) setTimes((prev) => ({ ...prev, ...existing }));

        const handler = (e: Event) => {
            const { id, ms } = (e as CustomEvent).detail;
            setTimes((prev) => ({ ...prev, [id]: ms }));
        };
        window.addEventListener("klaviyo-form-loaded", handler);
        return () => window.removeEventListener("klaviyo-form-loaded", handler);
    }, []);

    return (
        <div className="mt-8 p-4 bg-gray-100 rounded-lg text-sm font-mono">
            <h2 className="font-bold mb-2 text-base font-sans">
                Klaviyo Form Load Times
            </h2>
            <ul className="space-y-1">
                {FORM_IDS.map((id) => (
                    <li key={id}>
                        <span className="text-gray-700">{id}</span>
                        {" — "}
                        {times[id] ? (
                            <span className="text-green-700 font-semibold">
                                {times[id]}ms
                            </span>
                        ) : (
                            <span className="text-yellow-600">loading…</span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
