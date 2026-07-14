import Image from "next/image";
import {
  Factory,
  Cog,
  Warehouse,
  Truck,
  Package,
  Boxes,
} from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { cn } from "@/lib/utils";

const items = [
  {
    src: "/images/gallery-drone-factory.png",
    title: "Modern Manufacturing Facility",
    description:
      "Large-scale production infrastructure designed for high-volume industrial packaging.",
    icon: Factory,
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: "/images/gallery-production-line.png",
    title: "Automated Production Lines",
    description:
      "High-speed extrusion and circular weaving operations for consistent quality.",
    icon: Cog,
  },
  {
    src: "/images/gallery-machinery.png",
    title: "Advanced Machinery",
    description:
      "Modern equipment engineered for precision, efficiency, and reliability.",
    icon: Cog,
  },
  {
    src: "/images/gallery-warehouse.png",
    title: "Warehouse & Storage",
    description:
      "Organized inventory management ensuring quick dispatch across India.",
    icon: Warehouse,
  },
  {
    src: "/images/gallery-dispatch.png",
    title: "Nationwide Dispatch",
    description:
      "Efficient logistics supporting timely deliveries for bulk B2B orders.",
    icon: Truck,
  },
  {
    src: "/images/gallery-finished-products.png",
    title: "Finished Products",
    description:
      "Premium HDPE & PP woven packaging solutions ready for industrial use.",
    icon: Boxes,
    span: "lg:col-span-2",
  },
];

export function Gallery() {
  return (
    <section
      id="factory"
      className="bg-secondary py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Inside Our Facility"
          title="Built for Scale, Engineered for Reliability"
          description="Our manufacturing infrastructure is designed to deliver consistent quality, high production capacity, and dependable supply for industrial customers across India."
        />

        <div className="mt-12 grid auto-rows-[260px] grid-cols-1 gap-5 sm:grid-cols-2 sm:auto-rows-[280px] lg:mt-16 lg:grid-cols-4 lg:auto-rows-[320px]">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10",
                  item.span
                )}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width:640px)100vw,(max-width:1024px)50vw,25vw"
                  className="object-cover scale-105 blur-[2px] brightness-[0.45] transition-all duration-700 group-hover:scale-110 group-hover:blur-[1px] group-hover:brightness-[0.38]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2747]/95 via-[#0F2747]/65 to-[#0F2747]/30" />

                <div className="absolute inset-0 flex flex-col justify-end p-7 lg:p-8">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm">
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  <h3 className="text-2xl font-extrabold leading-tight text-white lg:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-md text-base leading-7 text-white/85">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}