# Sapphire Night

## Its flower: blue water lily (ព្រលឹត)

`public/templates/sapphire-night/lily*.webp` are cut out of "Egyptian lotus (Nymphaea nouchali var caerulea) flower.jpg" on Wikimedia Commons (public domain, no credit required). The photographed flower is pink; its petals were tinted blue for this design.
https://commons.wikimedia.org/wiki/File:Egyptian_lotus_(Nymphaea_nouchali_var_caerulea)_flower.jpg

Used by the doors (`DoorsGlow.tsx`), the schedule bullets, the dividers, the cover's crest and the invitation card's corners (`SapphireLily` in `art.tsx`). The gold crown, medallion, crests, divider lines, photo ring and corner vines are drawn as SVG in `ornaments.tsx`, with a glint of light and sparkling sapphires; stars and fireflies are plain CSS (`sn-star`, `sn-firefly` in app/globals.css). From the third photo on, the gallery is a pinned reel: each photo glides in from the right and rests at the centre over a blurred glow of itself (`SnPhotoReel` in `motion.tsx`, `.sn-reel*` in app/globals.css); without scroll-driven animations, or with reduced motion, it is a plain column. The other artwork comes from the template's Canva design (see `art.tsx`). The page background is `SapphireSky` in `art.tsx` (gradients only: moon glow, drifting sapphire light `.sn-aurora`, star dust, horizon glow); the doors draw the same sky across both leaves (`Doors.tsx`).
