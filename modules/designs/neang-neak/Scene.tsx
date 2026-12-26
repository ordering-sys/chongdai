/* eslint-disable @next/next/no-img-element -- host photos are Supabase signed URLs of unknown size; design art is sized by CSS */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { serif } from "./fonts";
import { ART, initial, type Names } from "./palette";
import { Picture } from "./Pictures";
import "./scene.css";
import "./theme.css";

/** The couple's own mark: their two first letters on a small teal medal in a gold rim. */
export function Medal({ names: n, className }: { names: Names; className?: string }) {
  return (
    <span aria-hidden className={cn("nn-medal", className)}>
      <span lang="km" className="font-moul">{initial(n.groomKm)}<i>&amp;</i>{initial(n.brideKm)}</span>
      <span lang="en" className={serif.className}>{initial(n.groomEn)}<i>&amp;</i>{initial(n.brideEn)}</span>
    </span>
  );
}

/** One of the arch's two shapes. Both are there; scene.css shows the one that suits the photograph. */
const Arch = ({ shape, eager }: { shape: "tall" | "wide"; eager: boolean }) => (
  <img src={ART.arch[shape]} width={shape === "tall" ? 1000 : 1400} height={shape === "tall" ? 1304 : 1051} alt="" loading={eager && shape === "tall" ? "eager" : "lazy"} className="nn-rim" data-shape={shape} />
);

/**
 * The pool, the Twin Naga Arch standing in it with the couple's portrait, and the names on the
 * dark water: what the first scene and the still covers are made of. The settled look is the
 * morning over the pool; before the opening `.nn-deep` and `.nn-veil` lie over it and the arch
 * waits lower and larger, with its two heads on both sides of the pearl (scene.css). `photo` is
 * what the arch holds; `children` comes over everything.
 */
export function Pool({ photo, medal, words, eager = true, wide = false, card = false, children }: { photo: ReactNode; medal: ReactNode; words: ReactNode; eager?: boolean; wide?: boolean; card?: boolean; children?: ReactNode }) {
  return (
    <>
      <div aria-hidden className="nn-far"><Picture art="pool" eager={eager} card={card} className="nn-pool" /><span className="nn-dawn" /></div>
      <div aria-hidden className="nn-deep"><Picture art="under" eager={eager} card={card} /><span className="nn-beams" /><span className="nn-skin" /></div>
      <div className="nn-arch">
        <div className="nn-arch-in">
          <span aria-hidden className="nn-mirror"><Arch shape={wide ? "wide" : "tall"} eager={eager} /></span>
          <span aria-hidden className="nn-behind" />
          <div className="nn-pane">{photo}<span aria-hidden className="nn-pane-veil" /></div>
          <span aria-hidden className="nn-front">
            <Arch shape={wide ? "wide" : "tall"} eager={eager} />
            <span className="nn-gleam"><i /></span>
            <span className="nn-dim" />
          </span>
          {medal}
        </div>
        <span aria-hidden className="nn-bead"><i /><img src={ART.pearl} width={360} height={369} alt="" /></span>
      </div>
      <div aria-hidden className="nn-veil"><span className="nn-skin" /></div>
      <span aria-hidden className="nn-bubbles">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
      <img src={ART.lily} width={1150} height={808} alt="" aria-hidden loading={eager ? "eager" : "lazy"} className="nn-lily" />
      <span aria-hidden className="nn-shade" />
      <div className="nn-words">{words}</div>
      {children}
    </>
  );
}
