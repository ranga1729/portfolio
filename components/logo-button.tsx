import Link from "next/link";

export default function LogoButton() {
  return (
    <Link
      href="/"
      aria-label="Ranga Mudunkotuwa Home"
      className="group inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <svg
        viewBox="0 0 120 98"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-11 w-auto"
      >
        <rect
          x="1.5"
          y="1.5"
          width="117"
          height="95"
          className="stroke-border transition-colors duration-300 group-hover:stroke-accent"
          strokeWidth="3"
        />
        <path
          d="M30 36H42.2C47.3 36 50.4 38.8 50.4 43.6C50.4 47.4 48.2 50 44.6 50.8L51 63H46.1L40.3 51.4H34.3V63H30V36ZM34.3 39.7V47.8H41.8C44.6 47.8 46.1 46.3 46.1 43.7C46.1 41.2 44.6 39.7 41.8 39.7H34.3Z"
          className="fill-foreground transition-colors duration-300 group-hover:fill-white"
        />
        <path
          d="M54.8 36H59.6L68.1 56.2L76.6 36H81.4V63H77.2V44.1L69.6 61.8H66.6L59 44.1V63H54.8V36Z"
          className="fill-foreground transition-colors duration-300 group-hover:fill-white"
        />
        <rect
          x="86"
          y="58.5"
          width="4.5"
          height="4.5"
          className="fill-foreground transition-colors duration-300 group-hover:fill-white"
        />
      </svg>
    </Link>
  );
}