import KlaviyoLoadTimes from "./KlaviyoLoadTimes";

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-8">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold mb-4">
                    Klaviyo Forms Test
                </h1>
                <p className="text-gray-600">
                    Popup form TQukzn opens automatically. 4 embedded forms
                    below.
                </p>
            </div>

            <div className="w-full max-w-2xl space-y-6">
                <div className="klaviyo-form-YanyUp"></div>
                <div className="klaviyo-form-StNbGd"></div>
                <div className="klaviyo-form-SHwSjN"></div>
                <div className="klaviyo-form-RmF6gM"></div>
            </div>

            <KlaviyoLoadTimes />
        </main>
    );
}
