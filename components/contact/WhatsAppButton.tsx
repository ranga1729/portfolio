import { ArrowUpRight } from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";

interface WhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
}

export default function WhatsAppButton({
  phoneNumber,
  message = "Hi Ranga! I'd like to get in touch with you.",
}: WhatsAppButtonProps) {
  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ranga Mudunkotuwa on WhatsApp"
      className="
        group relative flex min-h-24 flex-col
        items-center justify-center gap-3
        rounded-xl border border-white/8
        bg-white/2.5 px-3 py-5
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:border-green-400/40
        hover:bg-white/[0.07]
        hover:shadow-[0_12px_35px_rgba(34,197,94,0.10)]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-green-400
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[#08090D]
        sm:min-h-28 sm:px-4 sm:py-6
      "
    >
      {/* External Link Indicator */}
      <ArrowUpRight
        size={14}
        className="
          absolute right-3 top-3
          text-zinc-600 opacity-0
          transition-all duration-300
          group-hover:-translate-y-0.5
          group-hover:translate-x-0.5
          group-hover:text-green-400
          group-hover:opacity-100
        "
      />

      {/* WhatsApp Icon */}
      <BsWhatsapp
        size={25}
        aria-hidden="true"
        className="
          text-zinc-400
          transition-all duration-300
          group-hover:scale-110
          group-hover:text-white
        "
      />

      {/* Platform Name */}
      <span
        className="
          font-mono text-xs tracking-wide
          text-zinc-500
          transition-colors duration-300
          group-hover:text-zinc-200
        "
      >
        WhatsApp
      </span>
    </a>
  );
}