import { MapPin, Quote, Star, BadgeCheck } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";

const testimonials = [
  {
    quote:
      "Consistent strength, on-time dispatch, and dependable service across our plants.",
    name: "Rajesh Menon",
    role: "Procurement Head",
    company: "Deccan Cement",
    location: "Hyderabad, Telangana",
  },
  {
    quote:
      "Their custom printed packaging gave our product a more premium shelf presence.",
    name: "Harpreet Singh",
    role: "Director",
    company: "Sona Agro Foods",
    location: "Karnal, Haryana",
  },
  {
    quote:
      "Reliable bulk supply and responsive coordination for our multi-state requirements.",
    name: "Anita Deshmukh",
    role: "Operations Manager",
    company: "Sahyadri Fertilizers",
    location: "Pune, Maharashtra",
  },
];

export function Testimonials() {
  return (
    <section className="bg-secondary py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Feedback"
          title="Trusted by Industrial Buyers Nationwide"
          description="Manufacturers and businesses across India rely on Shakti Packaging for consistent quality, dependable service, and bulk supply."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="group relative flex min-h-[360px] flex-col rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl"
            >
              {/* Decorative Quote */}
              <Quote className="absolute right-7 top-7 h-10 w-10 text-accent/15" />

              {/* Reviewer */}
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {item.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-primary">
                    {item.name}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {item.role}
                  </p>

                  <p className="text-sm font-medium text-primary/80">
                    {item.company}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-4 w-4 fill-accent text-accent"
                    />
                  ))}

                  <span className="ml-2 text-sm font-semibold text-primary">
                    5.0
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Verified Buyer
                </span>
              </div>

              <div className="my-6 h-px bg-border" />

              {/* Review */}
              <blockquote className="flex-1 text-base italic leading-8 text-primary/85">
                “{item.quote}”
              </blockquote>

              <div className="mt-8 border-t border-border pt-5">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {item.location}
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}