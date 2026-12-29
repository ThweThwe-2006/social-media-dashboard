const ICONS = {
  facebook: { src: "/icon-facebook.svg", alt: "Facebook" },
  twitter: { src: "/icon-twitter.svg", alt: "Twitter" },
  instagram: { src: "/icon-instagram.svg", alt: "Instagram" },
  youtube: { src: "/icon-youtube.svg", alt: "YouTube" },
};

export function PlatformIcon({ platform }) {
  const icon = ICONS[platform];
  if (!icon) return null;

  return (
    <img
      src={icon.src}
      alt={icon.alt}
      className="h-5 w-5 shrink-0 object-contain"
    />
  );
}
