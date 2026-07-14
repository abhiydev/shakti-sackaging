import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:right-5">
      {/* WhatsApp */}
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex items-center justify-center rounded-full bg-[#22C55E] text-white shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl lg:h-14 lg:justify-start lg:gap-3 lg:rounded-full lg:px-5"
      >
        <span className="flex h-12 w-12 items-center justify-center lg:h-14 lg:w-14">
          <WhatsAppIcon className="h-6 w-6 lg:h-7 lg:w-7" />
        </span>

        <span className="hidden whitespace-nowrap pr-1 text-sm font-semibold lg:inline">
          WhatsApp
        </span>
      </a>

      {/* Call */}
      <a
        href={site.phoneHref}
        aria-label="Call Now"
        className="group flex items-center justify-center rounded-full bg-accent text-accent-foreground shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl lg:h-14 lg:justify-start lg:gap-3 lg:rounded-full lg:px-5"
      >
        <span className="flex h-12 w-12 items-center justify-center lg:h-14 lg:w-14">
          <Phone className="h-5 w-5 lg:h-6 lg:w-6" />
        </span>

        <span className="hidden whitespace-nowrap pr-1 text-sm font-semibold lg:inline">
          Call Now
        </span>
      </a>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 3.2a12.7 12.7 0 0 0-10.84 19.3L3.5 28.8l6.48-1.7A12.8 12.8 0 1 0 16 3.2Zm0 22.96a10.24 10.24 0 0 1-5.22-1.43l-.38-.22-3.84 1 1.03-3.74-.25-.39A10.25 10.25 0 1 1 16 26.16Zm5.62-7.68c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.76.97-.93 1.17c-.17.2-.34.22-.64.07a8.36 8.36 0 0 1-2.45-1.5 9.2 9.2 0 0 1-1.7-2.12c-.18-.3 0-.46.14-.61.14-.14.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}