import Image from "next/image";
import {
  Award,
  FileCheck,
  Flag,
  LucideIcon,
  ShieldCheck,
} from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";

type Certification = {
  label: string;
  sub: string;
  image?: string;
  icon?: LucideIcon;
};

const certs: Certification[] = [
  {
    label: "ISO 9001:2015",
    sub: "Quality Management",
    image: "/certifications/iso.png",
  },
  {
    label: "GST Registered",
    sub: "Compliant Enterprise",
    icon: FileCheck,
  },
  {
    label: "MSME Certified",
    sub: "Udyam Registered",
    image: "/certifications/msme.png",
  },
  {
    label: "Make in India",
    sub: "Proudly Manufactured",
    image: "/certifications/make-in-india.png",
  },
  {
    label: "Quality Assurance",
    sub: "In-house QC Lab",
    icon: ShieldCheck,
  },
];

export function Certifications() {
  return (
    <section className="bg-background py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Compliance"
          title="Certified Quality You Can Rely On"
          description="Our processes and products meet recognized national standards and quality benchmarks."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5 lg:gap-5">
          {certs.map((cert) => (
            <div
              key={cert.label}
              className="group flex min-h-60 flex-col items-center justify-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-white p-3 shadow-sm transition group-hover:shadow-md">
                {cert.image ? (
                  <Image
                    src={cert.image}
                    alt={cert.label}
                    width={56}
                    height={56}
                    className="h-auto w-full object-contain"
                  />
                ) : cert.icon ? (
                  <cert.icon className="h-8 w-8 text-accent" />
                ) : null}
              </div>

              <span className="mt-6 text-base font-bold text-primary">
                {cert.label}
              </span>

              <span className="mt-3 text-sm text-muted-foreground">
                {cert.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}