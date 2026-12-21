import { buildWhatsAppUrl } from "@/lib/hampers-utils";

interface WaOrderButtonProps {
  message: string;
  label?: string;
  phone?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<WaOrderButtonProps["size"]>, string> = {
  sm: "h-10 px-4 text-sm gap-2",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2.5",
};

export function WaOrderButton({
  message,
  label = "Minta Quotation via WhatsApp",
  phone,
  size = "md",
  fullWidth = false,
  className = "",
}: WaOrderButtonProps): React.JSX.Element {
  const href = buildWhatsAppUrl(message, phone);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-whatsapp font-semibold text-whatsapp-foreground shadow-xs transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${SIZE_CLASSES[size]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <svg
        className="h-4 w-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
      <span>{label}</span>
    </a>
  );
}
