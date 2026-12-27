import type { ReactNode } from "react";

/** Angkor Dusk's own small icons: one fine line, drawn on the same 24 px grid. */
const icon = (paths: ReactNode) => function DuskIcon({ size = 21 }: { size?: number }) {
  return <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">{paths}</svg>;
};

export const BudIcon = icon(<path d="M12 3c3.6 3.2 5 6 5 8.4 0 3-2.2 5.1-5 5.1s-5-2.1-5-5.1C7 9 8.400 6.200 12 3ZM12 8.500c1.700 2 2.300 3.600 2.300 5M12 8.500c-1.700 2-2.300 3.600-2.300 5M12 16.500V21M8.500 21h7" />);
export const LampIcon = icon(<path d="M12 3c2.200 2.300 3 3.900 3 5.300A3 3 0 0 1 9 8.300C9 6.900 9.800 5.300 12 3ZM5 14h14c-.5 2.800-3.300 4.500-7 4.500S5.500 16.800 5 14ZM12 11.300V14M9 21.500h6" />);
export const WindowIcon = icon(<path d="M4 4.500h16v3H4zM5.500 7.500V19M18.500 7.500V19M3.500 19h17v2h-17zM8.500 19v-8.500h7V19" />);
export const PinIcon = icon(<path d="M12 21.500c4.300-4.600 6.500-8.200 6.500-11.500a6.500 6.500 0 0 0-13 0c0 3.300 2.200 6.900 6.500 11.500ZM12 6.800c1.500 1.400 2 2.500 2 3.500a2 2 0 0 1-4 0c0-1 .5-2.100 2-3.500Z" />);
export const LetterIcon = icon(<path d="M4 10.500 12 4l8 6.500V20H4zM4 10.500l8 5.500 8-5.500M8 8V7" />);
export const GiftBoxIcon = icon(<path d="M4.500 12h15v8h-15zM3.500 8.500h17V12h-17zM12 8.500V20M12 8.500C9 8.500 7.500 7.300 7.500 6c0-1 .8-1.700 1.700-1.700 1.500 0 2.500 1.800 2.800 4.200.3-2.400 1.300-4.200 2.800-4.200.9 0 1.700.7 1.700 1.700 0 1.300-1.500 2.500-4.500 2.500Z" />);
/** Shows what a tap does: pause while the song plays, play while it is off. */
export function SongIcon({ playing }: { playing: boolean }) {
  return <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="#F0D89A">{playing ? <path d="M7 5h3.600v14H7zM13.400 5H17v14h-3.600z" /> : <path d="M8 5v14l11-7z" />}</svg>;
}
