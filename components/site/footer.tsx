import { Package, MapPin, FileText } from "lucide-react";

import { InquiryForm } from "@/components/site/inquiry-form";
import { navLinks, site } from "@/lib/site";

const products = [
  "HDPE Woven Bags",
  "PP Woven Bags",
  "HDPE Fabric Rolls",
  "Stretch Film",
];

export function Footer() {
  return (
    <footer className="bg-[#0a1c34] text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Company */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Package className="h-5 w-5" />
              </span>

              <span>
                <span className="block text-lg font-bold text-white">
                  {site.name}
                </span>
                <span className="block text-xs text-white/60">
                  Demo homepage preview
                </span>
              </span>
            </div>

            <p className="mt-5 text-sm leading-6 text-white/70">
              A refined demonstration of an industrial packaging brand. Company
              profile, verified capabilities, and contact details will be added
              before launch.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Products
              </h3>

              <ul className="mt-5 space-y-3 text-sm">
                {products.map((item) => (
                  <li key={item}>
                    <a
                      href="#products"
                      className="transition hover:text-accent"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Explore
              </h3>

              <ul className="mt-5 space-y-3 text-sm">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact details
            </h3>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-5 text-sm leading-6 text-white/70">
              <MapPin className="mb-3 h-5 w-5 text-accent" />

              <p>
                Factory and sales contact information will be added here
                once confirmed.
              </p>

              <div className="my-4 h-px bg-white/10" />

              <FileText className="mb-3 h-5 w-5 text-accent" />

              <p>
                Verified compliance documents and product catalogue links can be
                added here.
              </p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick enquiry
            </h3>

            <p className="mt-4 text-sm leading-6 text-white/60">
              Demo form — connect to email or CRM when ready.
            </p>

            <div className="mt-5">
              <InquiryForm />
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-sm text-white/50">
          <p>
            © {new Date().getFullYear()} {site.name}. Demo preview.
          </p>
        </div>
      </div>
    </footer>
  );
}