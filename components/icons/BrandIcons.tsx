type IconProps = {
  className?: string;
};

export function StarMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 1.2 13.35 10.65 22.8 12 13.35 13.35 12 22.8 10.65 13.35 1.2 12 10.65 10.65Z"
      />
    </svg>
  );
}

export function HangerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 9.5a4.2 4.2 0 0 1 2.2 7.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M34.2 17.2 54.5 32.2c1.3.9.6 2.9-.9 2.9H10.4c-1.5 0-2.2-2-.9-2.9L29.8 17.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12.5 35.1h39" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function FlowerArt({ className }: IconProps) {
  return (
    <svg viewBox="0 0 220 320" fill="none" className={className} aria-hidden="true">
      <path
        d="M78 308c18-48 16-92 34-128 10-20 28-34 42-58"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M112 180c-28 6-48 28-52 52 22-6 40-8 52-8"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M126 150c26 8 42 2 62-16-18 20-34 28-62 28"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M148 92c8-28 28-42 52-48-22 18-36 34-40 58 6-2 12-6 16-10"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M154 86c18 6 28 22 30 40-14-8-24-20-30-40Z"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M142 78c-2-24 12-42 34-54"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M168 46c10 8 14 20 12 32"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M186 58c12-2 22 6 26 16"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function TikTokIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 6.2c.7 2.2 2.2 3.6 4.4 4v2.4c-1.5 0-2.9-.5-4.1-1.3v5.4a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v2.6a2.9 2.9 0 1 0 2 2.8V4.8H14v1.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.1 8.5h2.2V5.5h-2.2c-2.2 0-3.6 1.4-3.6 3.6v1.5H8.4V13h2.1v7h2.9v-7h2.4l.4-2.4h-2.8V9.3c0-.5.3-.8.9-.8Z"
      />
    </svg>
  );
}

const socialIcons = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
} as const;

export function SocialIcon({
  name,
  className,
}: {
  name: keyof typeof socialIcons;
  className?: string;
}) {
  const Icon = socialIcons[name];
  return <Icon className={className} />;
}

