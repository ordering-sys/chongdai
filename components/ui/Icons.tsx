import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Icon({ size = 20, strokeWidth = 2, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export const SunIcon = (p: IconProps) => <Icon {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></Icon>;
export const MoonIcon = (p: IconProps) => <Icon {...p}><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z" /></Icon>;
export const CheckIcon = (p: IconProps) => <Icon strokeWidth={2.4} {...p}><path d="M5 12l5 5 9-10" /></Icon>;
export const BackIcon = (p: IconProps) => <Icon {...p}><path d="M15 5l-7 7 7 7" /></Icon>;
export const CloseIcon = (p: IconProps) => <Icon {...p}><path d="M6 6l12 12M18 6L6 18" /></Icon>;
export const MenuIcon = (p: IconProps) => <Icon {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>;
export const ChevronRightIcon = (p: IconProps) => <Icon {...p}><path d="M9 5l7 7-7 7" /></Icon>;
export const EyeIcon = (p: IconProps) => <Icon {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Icon>;
export const EyeOffIcon = (p: IconProps) => <Icon {...p}><path d="M3 3l18 18M10.6 5.1A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2" /></Icon>;
export const UserIcon = (p: IconProps) => <Icon {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></Icon>;
export const PlusIcon = (p: IconProps) => <Icon {...p}><path d="M12 5v14M5 12h14" /></Icon>;
export const PlayIcon = (p: IconProps) => <Icon fill="currentColor" stroke="none" {...p}><path d="M8 5v14l11-7z" /></Icon>;
export const PauseIcon = (p: IconProps) => <Icon fill="currentColor" stroke="none" {...p}><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></Icon>;
export const GridIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></Icon>;
export const EditIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M4 20h4L19 9l-4-4L4 16v4z" /></Icon>;
export const QrIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3" /></Icon>;
export const SendIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M4 12l16-8-6 16-3-7z" /></Icon>;
export const ClockIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>;
export const ChatIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M12 4c5 0 9 3.4 9 7.6s-4 7.6-9 7.6c-1 0-2-.1-2.900-.4L4.500 21l.9-3.900C3.900 15.700 3 13.700 3 11.600 3 7.400 7 4 12 4z" /><path d="M8.200 11.700h.01M12 11.700h.01M15.800 11.700h.01" strokeWidth={2.4} /></Icon>;
export const MailIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></Icon>;
export const PinIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></Icon>;
export const GiftIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M3 9h18v12H3zM12 9v12M3 13h18M12 9c-2-4-6-4-6-1s6 1 6 1zM12 9c2-4 6-4 6-1s-6 1-6 1z" /></Icon>;

/** Google "G" in its brand colours. */
export function GoogleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.9l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.29a7.2 7.2 0 0 1 0-4.58V6.6H1.28a12 12 0 0 0 0 10.8l4.01-3.11z" />
      <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.28 6.6l4.01 3.11C6.23 6.86 8.88 4.75 12 4.75z" />
    </svg>
  );
}
export const HeartIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></Icon>;
export const ListIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" /></Icon>;
export const ImageIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="1.8" /><path d="M21 16l-5-5-9 9" /></Icon>;
export const MusicIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M9 18V6l11-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="17.5" cy="16" r="2.5" /></Icon>;
export const GlobeIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></Icon>;
export const DownloadIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></Icon>;
export const LockIcon = (p: IconProps) => <Icon strokeWidth={1.9} {...p}><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Icon>;
export const PhoneIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" /></Icon>;
export const FacebookIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></Icon>;
export const ArrowUpIcon = (p: IconProps) => <Icon {...p}><path d="M12 19V5M6 11l6-6 6 6" /></Icon>;
/** A clockwise arrow: try again, reload. */
export const RetryIcon = (p: IconProps) => <Icon strokeWidth={1.9} {...p}><path d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5" /><path d="M20 3.5v5h-5" /></Icon>;
export const LinkIcon = (p: IconProps) => <Icon strokeWidth={1.9} {...p}><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" /><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" /></Icon>;
export const CopyIcon = (p: IconProps) => <Icon strokeWidth={1.9} {...p}><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9" /></Icon>;
export const ExternalIcon = (p: IconProps) => <Icon strokeWidth={1.9} {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" /></Icon>;
export const TrashIcon = (p: IconProps) => <Icon strokeWidth={1.8} {...p}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></Icon>;

/** Telegram's brand mark (filled circle with paper plane), in its own colours. */
export const TelegramIcon = ({ size = 20, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...props}>
    <circle cx="12" cy="12" r="12" fill="var(--color-telegram)" />
    <path fill="#fff" d="M5.4 11.8l11.6-4.5c.5-.2 1 .1.8.9l-2 9.3c-.1.7-.5.8-1.1.5l-3-2.2-1.4 1.4c-.2.2-.3.3-.6.3l.2-3.1 5.6-5.1c.2-.2 0-.3-.4-.1l-6.9 4.4-3-.9c-.6-.2-.7-.6.2-.9z" />
  </svg>
);

/** Facebook's brand mark (blue circle with the white "f"), in its own colours. */
export const FacebookBrandIcon = ({ size = 20, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...props}>
    <circle cx="12" cy="12" r="12" fill="var(--color-messenger)" />
    <path fill="#fff" d="M16.7 15.5l.5-3.500h-3.300V9.800c0-.95.46-1.870 1.950-1.870h1.500V5s-1.370-.23-2.680-.23c-2.730 0-4.520 1.650-4.520 4.650V12H7.100v3.500h3.050v8.360a12.100 12.100 0 0 0 3.750 0V15.500z" />
  </svg>
);

/** Messenger's brand mark (speech bubble with lightning bolt), in its own colours. */
export const MessengerIcon = ({ size = 20, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...props}>
    <path fill="var(--color-messenger)" d="M12 1.5C6.1 1.5 1.5 5.8 1.5 11.6c0 3 1.2 5.6 3.3 7.4.2.2.3.4.3.6l.1 1.9c0 .6.6 1 1.2.7l2.1-.9c.2-.1.4-.1.6-.1 1 .3 2 .4 3 .4 5.9 0 10.5-4.3 10.5-10.1S17.9 1.5 12 1.5z" />
    <path fill="#fff" d="M5.7 14.7l3.1-4.9c.5-.8 1.5-1 2.2-.4l2.5 1.8c.2.2.5.2.8 0l3.3-2.5c.4-.3 1 .2.7.6l-3.1 4.9c-.5.8-1.5 1-2.2.4l-2.5-1.8c-.2-.2-.5-.2-.8 0l-3.3 2.5c-.4.3-1-.2-.7-.6z" />
  </svg>
);

// Host sidebar: rounded outlines with a small gap, all drawn in one weight.
export const SidebarIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><path d="M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM10 4v16" /></Icon>;
export const NavListIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><path d="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6M4 8l6.4 4.6a2.8 2.8 0 0 0 3.2 0L17 10" /></Icon>;
export const NavNewIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><path d="M20 12v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h5M18 3v6M15 6h6M8 12h5M8 16h8" /></Icon>;
export const NavOverviewIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><path d="M6 4h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 4h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2M6 14h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2M16 14h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z" /></Icon>;
export const NavRepliesIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><path d="M12 4a8 8 0 1 1-3.6 15.1L4 20l1-4.2A8 8 0 0 1 8 5M8.5 12h.01M12 12h.01M15.5 12h.01" /></Icon>;
export const NavGuestsIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><path d="M9 5a3.2 3.2 0 1 0 0 6.4A3.2 3.2 0 0 0 9 5zM3 19c0-3 2.5-5 6-5s6 2 6 5M15.5 5.3a3 3 0 0 1 0 5.8M18 14.5c1.9.7 3 2.3 3 4.5" /></Icon>;
export const NavCalendarIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><rect x="4" y="5.5" width="16" height="14.5" rx="3" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></Icon>;
export const NavGiftIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><path d="M20 12v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6.5M3 8h18v3.5H3zM12 8v13M12 8C9 8 7 7 7 5.3S10 2.5 12 8c2-5.5 5-4.4 5-2.7S15 8 12 8" /></Icon>;
export const NavEditIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16zM13.5 6.5l4 4M14 20h6" /></Icon>;
export const SignOutIcon = (p: IconProps) => <Icon strokeWidth={1.7} {...p}><path d="M14 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h7a3 3 0 0 0 3-3v-1M17 9V7M10 12h11M18 9l3 3-3 3" /></Icon>;

/** Preview devices. */
export const SmartphoneIcon = (p: IconProps) => <Icon {...p}><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></Icon>;
export const TabletIcon = (p: IconProps) => <Icon {...p}><rect x="4" y="2.5" width="16" height="19" rx="2.5" /><path d="M11 18.5h2" /></Icon>;
export const LaptopIcon = (p: IconProps) => <Icon {...p}><rect x="4.5" y="4.5" width="15" height="11" rx="2" /><path d="M2 19.5h20" /></Icon>;
export const ExpandIcon = (p: IconProps) => <Icon {...p}><path d="M14.5 4H20v5.5M9.5 20H4v-5.5M20 4l-6.5 6.5M4 20l6.5-6.5" /></Icon>;
