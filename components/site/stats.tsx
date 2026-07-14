import { InquiryForm } from "./inquiry-form";

const stats = [
    {
        value: "25+",
        label: "Years of experience",
    },
    {
        value: "3,600 MT",
        label: "Annual production capacity",
    },
    {
        value: "2,500+",
        label: "Happy clients",
    },
    {
        value: "22",
        label: "States served",
    },
    {
        value: "48,000+",
        label: "Orders delivered",
    },
];

export function Stats() {
    return (
        <section
            id="stats"
            className="bg-primary py-20 sm:py-24 lg:py-32"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.12em] text-accent">
                        By the numbers
                    </span>

                    <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Scale, reliability, and reach you can trust
                    </h2>
                </div>

                <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-5">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex min-h-44 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition hover:border-accent/40 hover:bg-white/10"
                        >
                            <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                {stat.value}
                            </div>

                            <div className="mt-4 text-sm font-medium leading-5 text-white/70">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mx-auto mt-12 max-w-2xl text-center text-sm leading-6 text-white/70 sm:mt-16">
                    <InquiryForm />
                </div>
            </div>
        </section>
    );
}