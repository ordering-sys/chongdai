import type { Invitation, Photo, Template } from "@/lib/mock-data";
import type { InvitedGuest } from "@/modules/guest/lib/greeting";

/**
 * Props every invitation layout receives. `guest`: set on a personal link
 * (/i/<slug>/<code>, Premium); the card greets them by name.
 */
export type LayoutProps = { invitation: Invitation; photos: Photo[]; template: Template; url: string; guest?: InvitedGuest };
