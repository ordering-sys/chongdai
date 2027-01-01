/** The guided tours: which page and which part of it each step shows. Their words are in `../content.ts`. */

/** "demo" is `/guide`: the screens after the home page, filled with a sample, so no step needs an account. */
export type GuidePage = "home" | "demo";
export const DEMO_PATH = "/guide";

/** What the demo page can show. The `edit…` ones are the editor's seven steps, in its order. */
export type DemoScreen =
  | "signin" | "code" | "list" | "designs"
  | "couple" | "date" | "venue" | "schedule" | "photos" | "music" | "gift"
  | "preview" | "plan" | "pay" | "share";
export const EDITOR_SCREENS: readonly DemoScreen[] = ["couple", "date", "venue", "schedule", "photos", "music", "gift"];

export type GuideStep = {
  id: string;
  page: GuidePage;
  /** `data-guide` value of the part to point at. The first one that is visible wins. */
  target: string;
  /** On the demo page: what it shows. */
  screen?: DemoScreen;
};

const home = <T extends string>(target: T) => ({ id: `home-${target}`, page: "home", target }) as const;
const demo = <T extends DemoScreen, G extends string = T>(screen: T, target: G = screen as string as G) =>
  ({ id: `demo-${target}`, page: "demo", target: `demo-${target}`, screen }) as const;

export const TOURS = {
  /** The whole way from the home page to sharing the link, in one go. */
  create: [
    home("templates"),
    home("create"),
    demo("signin"),
    demo("code"),
    demo("list"),
    demo("designs", "plans"),
    demo("designs"),
    demo("couple"),
    demo("date"),
    demo("venue"),
    demo("schedule"),
    demo("photos"),
    demo("music"),
    demo("gift"),
    demo("preview"),
    demo("plan"),
    demo("pay"),
    demo("share"),
  ],
  /** Around the home page. */
  site: [home("templates"), home("how"), home("guests"), home("pricing"), home("faq")],
  designs: [home("templates")],
  pricing: [home("pricing")],
  guests: [home("guests")],
  language: [home("language")],
} as const satisfies Record<string, readonly GuideStep[]>;

export type TourId = keyof typeof TOURS;
export const isTourId = (value: unknown): value is TourId => typeof value === "string" && Object.hasOwn(TOURS, value);
export const stepsOf = (tour: TourId): readonly GuideStep[] => TOURS[tour];

/** Which of the tours' pages an address is, or null. */
export function pageOf(path: string): GuidePage | null {
  if (path === "/" || path === "/en") return "home";
  return path === DEMO_PATH ? "demo" : null;
}
