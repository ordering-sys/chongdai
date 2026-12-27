"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap, Marker } from "leaflet";
import { cn } from "@/lib/cn";

/** The pin (matches PinIcon), anchored at its tip: the main colour (green in the app, maroon on invitations) and white, unless a design gives its own `fill` and `ink` (edge and dot). */
const pinSvg = (fill = "var(--color-maroon)", ink = "white") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="${fill}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.6" fill="${ink}" stroke="none"/></svg>`;

const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

type Props = {
  lat: number;
  lng: number;
  /** Editor: tap the map or drag the pin. Without it the map is a read-only preview. */
  onMove?: (lat: number, lng: number) => void;
  zoom?: number;
  className?: string;
  label?: string;
  /**
   * A fly-in: while false the map waits zoomed out over the city (3 levels out); when it turns
   * true it flies in to `zoom`. Unset: the map simply shows `zoom`.
   */
  arrive?: boolean;
  /** The pin's colours: `fill`, and `ink` for its edge and dot. Unset: the main colour and white. Read once, when the map loads. */
  pin?: { fill: string; ink: string };
};

/**
 * Real street map (Leaflet + OpenStreetMap tiles, no API key). Leaflet needs `window`, so it
 * loads after mount; the box keeps its size meanwhile so nothing jumps.
 */
export function VenueMap({ lat, lng, onMove, zoom = 16, className, label, arrive, pin: pinColors }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const marker = useRef<Marker | null>(null);
  const moveRef = useRef(onMove);
  useEffect(() => {
    moveRef.current = onMove;
  });
  const editable = Boolean(onMove);
  const arriveRef = useRef(arrive);
  useEffect(() => {
    arriveRef.current = arrive;
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = await import("leaflet");
      if (cancelled || !box.current || map.current) return;
      const m = L.map(box.current, {
        center: [lat, lng],
        zoom: arriveRef.current === false ? zoom - 3 : zoom,
        scrollWheelZoom: false,
        dragging: editable,
        touchZoom: editable,
        doubleClickZoom: editable,
        boxZoom: false,
        keyboard: editable,
        zoomControl: editable,
        attributionControl: false,
      });
      L.tileLayer(TILES, { attribution: ATTRIBUTION, maxZoom: 19, referrerPolicy: "strict-origin-when-cross-origin" }).addTo(m);
      L.control.attribution({ prefix: false }).addTo(m); // OSM requires the credit line
      const icon = L.divIcon({ html: pinSvg(pinColors?.fill, pinColors?.ink), className: "", iconSize: [34, 34], iconAnchor: [17, 33] });
      const pin = L.marker([lat, lng], { icon, draggable: editable, keyboard: false }).addTo(m);
      if (editable) {
        const send = (p: { lat: number; lng: number }) => moveRef.current?.(+p.lat.toFixed(6), +p.lng.toFixed(6));
        pin.on("dragend", () => send(pin.getLatLng()));
        m.on("click", (e) => send(e.latlng));
      }
      map.current = m;
      marker.current = pin;
    })();
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
      marker.current = null;
    };
    // Built once; position changes are applied below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editable]);

  // The fly-in, once the caller says so (e.g. when the map scrolls into view).
  useEffect(() => {
    const m = map.current;
    if (!arrive || !m || m.getZoom() === zoom) return;
    m.flyTo([lat, lng], zoom, { duration: 2.6, easeLinearity: 0.2 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arrive]);

  // Follow outside changes (a pasted link) without rebuilding the map.
  useEffect(() => {
    const m = map.current;
    if (!m || !marker.current) return;
    const cur = marker.current.getLatLng();
    if (cur.lat === lat && cur.lng === lng) return;
    marker.current.setLatLng([lat, lng]);
    if (!m.getBounds().pad(-0.2).contains([lat, lng])) m.setView([lat, lng], Math.max(m.getZoom(), 15));
  }, [lat, lng]);

  return (
    <div
      ref={box}
      role={label ? "img" : undefined}
      aria-label={label}
      className={cn("relative z-0 overflow-hidden bg-map-land", className)}
    />
  );
}
