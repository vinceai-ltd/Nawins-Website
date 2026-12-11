const LOGO_VARIANTS = {
  primary: "/Nawins-static/icons/icon-mark-primary-512.png",
  white: "/Nawins-static/icons/icon-mark-white-512.png",
  inverse: "/Nawins-static/icons/icon-mark-inverse-512.png",
  navy: "/Nawins-static/icons/icon-mark-navy-512.png",
  teal: "/Nawins-static/icons/icon-mark-teal-512.png",
  "wordmark-primary": "/Nawins-static/wordmarks/logo-horizontal-primary-1200.png",
  "wordmark-white": "/Nawins-static/wordmarks/logo-horizontal-white.png",
  "wordmark-inverse": "/Nawins-static/wordmarks/logo-horizontal-inverse.png",
} as const;

export type LogoVariant = keyof typeof LOGO_VARIANTS;

export default function Logo({
  variant = "primary",
  className = "",
  width = 192,
  height = 192,
  title = "Nawins Education",
}: {
  variant?: LogoVariant;
  className?: string;
  width?: number;
  height?: number;
  title?: string;
}) {
  return (
    <img
      src={LOGO_VARIANTS[variant]}
      alt={title}
      width={width}
      height={height}
      className={className}
      loading="eager"
      fetchPriority="high"
    />
  );
}
