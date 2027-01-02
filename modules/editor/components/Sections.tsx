"use client";
/* eslint-disable @next/next/no-img-element -- user uploads are data URLs in the prototype */

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DatePicker } from "@/components/ui/DatePicker";
import { TimePicker } from "@/components/ui/TimePicker";
import {
  CloseIcon, EditIcon, GiftIcon, GlobeIcon, MusicIcon, PinIcon, PlayIcon, PlusIcon, UserIcon,
} from "@/components/ui/Icons";
import { MockQr } from "@/components/invitation/MockQr";
import { VenueMap } from "@/components/ui/VenueMap";
import { isShortMapsLink, parseCoordinates, type LatLng } from "@/lib/maps-link";
import { cn } from "@/lib/cn";
import { MAX_UPLOAD_BYTES } from "@/modules/editor/lib/image";
import { listMusicTracks, uploadGiftQr, uploadMusic, uploadPhoto, type MusicTrack, type UploadError } from "@/lib/store";
import { formOfTemplate } from "@/lib/event-names";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatEnglishDate, formatKhmerDate, formatNumber, formatTime } from "@/lib/khmer";
import { PLANS, sampleInvitation, type Tier } from "@/lib/mock-data";
import type { Draft } from "@/lib/store";
import { editorContent } from "@/modules/editor/content";
import { birthdayContent } from "@/modules/event-forms/birthday/content";
import { Alert, CardHeader, EditorCard, SubHeading, LabelledField, TextArea, TextField, fieldClass } from "./fields";
import { newId } from "@/modules/editor/hooks/useDraft";
import { LoadingBlock } from "@/components/ui/Spinner";

export type SectionProps = {
  draft: Draft;
  update: (patch: Partial<Draft> | ((d: Draft) => Partial<Draft>)) => void;
  tier: Tier;
};

/* a. Couple */
export function CoupleSection({ draft, update }: SectionProps) {
  const c = useContent(editorContent).couple;
  const req = useContent(editorContent).required;
  // Parents are optional: folded away unless the host has already filled some in.
  const hasParents = (["groom", "bride"] as const).some((who) => Object.values(draft.parents[who]).some((v) => v.trim()));
  const [parentsOpen, setParentsOpen] = useState(hasParents);
  const names = (who: "groom" | "bride") => {
    const nameKm = who === "groom" ? "groomKm" : "brideKm";
    const nameEn = who === "groom" ? "groomEn" : "brideEn";
    return (
      <EditorCard>
        <CardHeader icon={<UserIcon size={20} />} title={c[who]} tone={who === "groom" ? "maroon" : "gold"} />
        <TextField id={`${who}-km`} requiredLabel={req} label={c.nameKm} lang="km" placeholder={sampleInvitation[nameKm]} value={draft[nameKm]} onChange={(e) => update({ [nameKm]: e.target.value })} />
        <TextField id={`${who}-en`} requiredLabel={req} label={c.nameEn} lang="en" autoCapitalize="words" placeholder={sampleInvitation[nameEn]} value={draft[nameEn]} onChange={(e) => update({ [nameEn]: e.target.value })} />
      </EditorCard>
    );
  };
  const parents = (who: "groom" | "bride") => {
    const p = draft.parents[who];
    const sample = sampleInvitation.parents[who];
    const setParent = (key: keyof typeof p, value: string) =>
      update((d) => ({ parents: { ...d.parents, [who]: { ...d.parents[who], [key]: value } } }));
    return (
      <div className="flex flex-col gap-3">
        <SubHeading>{c[who]}</SubHeading>
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField id={`${who}-f-km`} label={c.fatherKm} lang="km" placeholder={sample.fatherKm} value={p.fatherKm} onChange={(e) => setParent("fatherKm", e.target.value)} />
          <TextField id={`${who}-m-km`} label={c.motherKm} lang="km" placeholder={sample.motherKm} value={p.motherKm} onChange={(e) => setParent("motherKm", e.target.value)} />
          <TextField id={`${who}-f-en`} label={c.fatherEn} lang="en" placeholder={sample.fatherEn} value={p.fatherEn} onChange={(e) => setParent("fatherEn", e.target.value)} />
          <TextField id={`${who}-m-en`} label={c.motherEn} lang="en" placeholder={sample.motherEn} value={p.motherEn} onChange={(e) => setParent("motherEn", e.target.value)} />
        </div>
      </div>
    );
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        {names("groom")}
        {names("bride")}
      </div>
      <div className="overflow-hidden rounded-3xl bg-white shadow-card">
        <button
          type="button"
          onClick={() => setParentsOpen((o) => !o)}
          aria-expanded={parentsOpen}
          aria-controls="parents-fields"
          className="flex min-h-16 w-full cursor-pointer items-center gap-3 px-4 py-3 text-left hover:bg-sand-light/50 lg:px-5"
        >
          <span className="min-w-0 grow">
            <span className="block text-[15px] leading-[1.6] font-bold">
              {c.parentsTitle} <span className="font-medium text-muted">· {c.optional}</span>
            </span>
            <span className="block text-[13px] leading-[1.7] text-muted">{c.parentsHint}</span>
          </span>
          <span className="shrink-0 text-sm font-semibold text-maroon">{parentsOpen ? c.hideParents : c.showParents}</span>
        </button>
        {parentsOpen && (
          <div id="parents-fields" className="grid gap-6 border-t border-line p-4 lg:grid-cols-2 lg:p-5">
            {parents("groom")}
            {parents("bride")}
          </div>
        )}
      </div>
    </div>
  );
}

/* b. Date and time */
export function DateSection({ draft, update }: SectionProps) {
  const c = useContent(editorContent).date;
  const req = useContent(editorContent).required;
  return (
    <EditorCard>
      <div className="grid gap-3 sm:grid-cols-2">
        <LabelledField id="date" label={c.date} requiredLabel={req}>
          {(labelId) => <DatePicker id="date" labelledBy={labelId} value={draft.eventDate} onChange={(eventDate) => update({ eventDate })} className={fieldClass} />}
        </LabelledField>
        <LabelledField id="time" label={c.time} requiredLabel={req}>
          {(labelId) => <TimePicker id="time" labelledBy={labelId} value={draft.startTime} onChange={(startTime) => update({ startTime })} className={fieldClass} />}
        </LabelledField>
      </div>
      {/* How it reads on the invitation: Khmer first, Western date smaller underneath. */}
      <div aria-live="polite">
        {draft.eventDate && (
          <div className="rounded-2xl bg-jade-soft/60 px-4 py-3.5 text-center">
            <div className="text-xs text-muted">{c.showsAs}</div>
            <div lang="km" className="text-[17px] leading-[1.8] font-semibold text-maroon lg:text-lg">{formatKhmerDate(draft.eventDate)}</div>
            <div lang="en" className="text-xs text-muted lg:text-[13px]">{formatEnglishDate(draft.eventDate)}</div>
            {draft.startTime && (
              <div className="mt-1 text-[13px] text-ink-soft">
                <span lang="km">{formatTime(draft.startTime, "km")}</span> · <span lang="en">{formatTime(draft.startTime, "en")}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </EditorCard>
  );
}

/* c. Venue: paste a Google Maps link, then fine-tune the pin on a real map. */
const PHNOM_PENH = { lat: 11.5564, lng: 104.9282 };

export function VenueSection({ draft, update }: SectionProps) {
  const c = useContent(editorContent).venue;
  const cards = useContent(editorContent).cards;
  const req = useContent(editorContent).required;
  const hasPin = !(draft.lat === 0 && draft.lng === 0);
  const pos = hasPin ? { lat: draft.lat, lng: draft.lng } : PHNOM_PENH;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${pos.lat},${pos.lng}`;
  const [link, setLink] = useState("");
  const [linkState, setLinkState] = useState<"idle" | "finding" | "found" | "error">("idle");

  async function applyLink(raw: string = link) {
    const text = raw.trim();
    if (!text) return;
    setLinkState("finding");
    let hit = parseCoordinates(text);
    if (!hit && isShortMapsLink(text)) {
      const res = await fetch("/api/maps/resolve", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url: text }) }).catch(() => null);
      if (res?.ok) hit = (await res.json()) as LatLng;
    }
    if (hit) {
      update({ lat: hit.lat, lng: hit.lng });
      setLinkState("found");
    } else {
      setLinkState("error");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <EditorCard>
        <CardHeader icon={<PinIcon size={20} />} title={cards.venue} />
        <div className="grid gap-3 lg:grid-cols-2">
          <TextField id="venue-km" requiredLabel={req} lang="km" label={c.nameKm} placeholder={sampleInvitation.venueNameKm} value={draft.venueNameKm} onChange={(e) => update({ venueNameKm: e.target.value })} />
          <TextField id="venue-en" requiredLabel={req} lang="en" label={c.nameEn} placeholder={sampleInvitation.venueNameEn} value={draft.venueNameEn} onChange={(e) => update({ venueNameEn: e.target.value })} />
          <TextField requiredLabel={req} id="addr-km" lang="km" label={c.addressKm} placeholder={sampleInvitation.venueAddressKm} value={draft.venueAddressKm} onChange={(e) => update({ venueAddressKm: e.target.value })} />
          <TextField requiredLabel={req} id="addr-en" lang="en" label={c.addressEn} placeholder={sampleInvitation.venueAddressEn} value={draft.venueAddressEn} onChange={(e) => update({ venueAddressEn: e.target.value })} />
        </div>
      </EditorCard>
      <EditorCard>
        <CardHeader icon={<GlobeIcon size={20} />} title={cards.map} tone="gold" />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="maps-link" className="text-[13px] font-semibold">{c.linkLabel}</label>
          <div className="flex gap-2">
            <input
              id="maps-link"
              type="url"
              inputMode="url"
              lang="en"
              placeholder={c.linkPlaceholder}
              value={link}
              onChange={(e) => {
                setLink(e.target.value);
                setLinkState("idle");
              }}
              onPaste={(e) => {
                const text = e.clipboardData.getData("text");
                if (text) {
                  e.preventDefault();
                  setLink(text.trim());
                  setLinkState("idle");
                  void applyLink(text);
                }
              }}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), applyLink())}
              aria-describedby="maps-link-help"
              className={cn(fieldClass, "min-w-0 grow")}
            />
            <Button type="button" variant="secondary" size="sm" onClick={() => applyLink()} disabled={!link.trim() || linkState === "finding"} className="shrink-0">
              {linkState === "finding" ? c.linkFinding : c.linkApply}
            </Button>
          </div>
          <p id="maps-link-help" aria-live="polite" className={cn("text-xs leading-[1.7]", linkState === "error" ? "text-alert" : linkState === "found" ? "text-jade" : "text-muted")}>
            {linkState === "error" ? c.linkError : linkState === "found" ? c.linkFound : c.linkHelp}
          </p>
        </div>
        <div className="relative">
          <VenueMap
            lat={pos.lat}
            lng={pos.lng}
            onMove={(lat, lng) => update({ lat, lng })}
            label={c.mapLabel}
            className="h-55 rounded-card ring-1 ring-line lg:h-70"
          />
          <span className="light-surface pointer-events-none absolute top-2 right-2 z-500 rounded-lg bg-white/95 px-2 py-1 text-[11px] text-ink-soft shadow-card">{c.tapPin}</span>
        </div>
        <div className="-mb-1 flex items-center justify-between gap-2">
          <span id="map-coords" lang="en" aria-live="polite" className="text-[13px] text-muted">
            {pos.lat.toFixed(5)}, {pos.lng.toFixed(5)}
          </span>
          <a href={directions} target="_blank" rel="noreferrer" className="flex min-h-11 items-center text-[13px] font-semibold text-maroon">
            {c.directions}
          </a>
        </div>
      </EditorCard>
    </div>
  );
}

/* d. Schedule */
export function ScheduleSection({ draft, update }: SectionProps) {
  const c = useContent(editorContent).schedule;
  const birthday = useContent(birthdayContent);
  const isBirthday = formOfTemplate(draft.templateId) === "birthday";
  const { lang } = useLanguage();
  const listRef = useRef<HTMLDivElement>(null);
  const prevCount = useRef(draft.schedule.length);
  useEffect(() => {
    if (draft.schedule.length > prevCount.current) {
      const rows = listRef.current?.querySelectorAll<HTMLElement>("[data-row]");
      rows?.[rows.length - 1]?.querySelector<HTMLElement>("button, input")?.focus();
    }
    prevCount.current = draft.schedule.length;
  }, [draft.schedule.length]);
  const setItem = (i: number, key: "time" | "titleKm" | "titleEn", value: string) =>
    update((d) => ({ schedule: d.schedule.map((ev, j) => (j === i ? { ...ev, [key]: value } : ev)) }));

  return (
    <EditorCard>
    <div ref={listRef} className="flex flex-col gap-2.5">
      {draft.schedule.length === 0 && <p className="rounded-card border-[1.5px] border-dashed border-line px-4 py-6 text-center text-sm text-muted">{c.empty}</p>}
      {draft.schedule.map((ev, i) => {
        const n = formatNumber(i + 1, lang);
        return (
          <div key={ev.id ?? i} data-row role="group" aria-label={`${c.event} ${n}`} className="flex flex-wrap items-start lg:flex-nowrap gap-2.5 glass-tile-phone max-lg:rounded-2xl max-lg:p-2.5 lg:[&:not(:first-child)_label]:sr-only">
            <span aria-hidden className={cn("mt-10 flex size-6 shrink-0 items-center justify-center rounded-full bg-maroon text-[11px] font-bold text-white", i > 0 && "lg:mt-3")}>{n}</span>
            <div className="w-40 shrink-0 lg:w-36">
              <LabelledField id={`time-${i}`} label={c.time}>
                {(labelId) => <TimePicker id={`time-${i}`} labelledBy={labelId} value={ev.time} onChange={(time) => setItem(i, "time", time)} className={fieldClass} />}
              </LabelledField>
            </div>
            <div className="flex min-w-0 grow flex-col gap-2.5 max-lg:order-last max-lg:basis-full lg:flex-row">
              <TextField id={`title-km-${i}`} label={c.titleKm} lang="km" placeholder={isBirthday ? birthday.eventKmExample : c.titleKmExample} value={ev.titleKm} onChange={(e) => setItem(i, "titleKm", e.target.value)} className="min-w-0 lg:flex-1" />
              <TextField id={`title-en-${i}`} label={c.titleEn} lang="en" placeholder={isBirthday ? birthday.eventEnExample : c.titleEnExample} value={ev.titleEn} onChange={(e) => setItem(i, "titleEn", e.target.value)} className="min-w-0 lg:flex-1" />
            </div>
            <button
              type="button"
              onClick={() => update((d) => ({ schedule: d.schedule.filter((_, j) => j !== i) }))}
              aria-label={`${c.remove} ${n}`}
              className={cn("mt-7 ml-auto flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-card text-muted transition-colors hover:bg-alert-soft hover:text-alert", i > 0 && "lg:mt-0")}
            >
              <CloseIcon size={16} />
            </button>
          </div>
        );
      })}
      <button
        type="button"
        onClick={() => update((d) => ({ schedule: [...d.schedule, { id: newId("ev"), time: "", titleKm: "", titleEn: "" }] }))}
        className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-card border-[1.5px] border-dashed border-gold bg-white font-semibold text-maroon transition-colors hover:bg-gold-soft/40 lg:w-auto lg:self-start lg:px-5"
      >
        <PlusIcon size={18} />
        {c.add}
      </button>
    </div>
    </EditorCard>
  );
}

/* e. Photos */
/** Upload errors caused by the chosen file itself, not by the account or the connection. */
const BAD_FILE: UploadError[] = ["size", "type", "read", "fake"];

export function PhotosSection({ draft, update, tier }: SectionProps) {
  const c = useContent(editorContent).photos;
  const { lang } = useLanguage();
  const input = useRef<HTMLInputElement>(null);
  const [failed, setFailed] = useState<{ name: string; error: UploadError }[]>([]);
  const [skipped, setSkipped] = useState(false);
  const [progress, setProgress] = useState<{ n: number; total: number } | null>(null);
  const uploading = progress !== null;
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const max = PLANS[tier].maxPhotos;
  const photos = draft.photos;
  const full = photos.length >= max;
  const overLimit = photos.length > max; // e.g. switched from a Premium to a Basic template
  const coverId = draft.coverPhotoId ?? photos[0]?.id;

  async function onFiles(files: FileList | null) {
    const list = files ? Array.from(files) : [];
    if (input.current) input.current.value = "";
    if (list.length === 0) return;
    setFailed([]);
    const room = Math.max(max - photos.length, 0);
    setSkipped(list.length > room);
    const batch = list.slice(0, room);
    let added = 0;
    for (const [i, file] of batch.entries()) {
      setProgress({ n: i + 1, total: batch.length });
      const result = await uploadPhoto(draft.id, file, photos.length + added);
      if (!result.ok) {
        setFailed((f) => [...f, { name: file.name, error: result.error }]);
        // A bad file only skips itself; any other problem would stop the remaining photos too.
        if (BAD_FILE.includes(result.error)) continue;
        break;
      }
      added += 1;
      const photo = result.photo;
      // Re-check here: two uploads started together must not exceed the limit.
      update((d) =>
        d.photos.length >= max
          ? {}
          : {
              photos: [...d.photos, { ...photo, position: d.photos.length }],
              coverPhotoId: d.coverPhotoId ?? photo.id,
            },
      );
    }
    setProgress(null);
  }

  function move(from: number, to: number) {
    if (to < 0 || to >= photos.length || from === to) return;
    update((d) => {
      const next = [...d.photos];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return { photos: next.map((p, i) => ({ ...p, position: i })) };
    });
  }

  function remove(id: string) {
    update((d) => {
      const next = d.photos.filter((p) => p.id !== id).map((p, i) => ({ ...p, position: i }));
      return { photos: next, coverPhotoId: d.coverPhotoId === id ? (next[0]?.id ?? null) : d.coverPhotoId };
    });
  }

  return (
    <EditorCard>
      <Badge tone={full ? "gold" : "neutral"} aria-live="polite" className="self-start">
        {c.count(formatNumber(photos.length, lang), formatNumber(max, lang))}
      </Badge>
      {photos.length > 1 && <p className="-mt-1 text-[13px] text-muted">{c.tapCover}</p>}

      <ul className="grid grid-cols-3 gap-2 lg:grid-cols-[repeat(auto-fill,minmax(140px,1fr))] lg:gap-3">
        {photos.map((p, i) => {
          const isCover = p.id === coverId;
          const n = formatNumber(i + 1, lang);
          return (
            <li
              key={p.id}
              draggable
              onDragStart={() => setDragIndex(i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIndex !== null) move(dragIndex, i);
                setDragIndex(null);
              }}
              onDragEnd={() => setDragIndex(null)}
              className={cn("group relative h-[110px] overflow-hidden rounded-card lg:h-40", dragIndex === i && "opacity-50", i >= max && "opacity-40")}
            >
              <button
                type="button"
                onClick={() => update({ coverPhotoId: p.id })}
                aria-label={`${c.photoLabel(n)}${isCover ? ` · ${c.cover}` : ` · ${c.makeCover}`}`}
                aria-pressed={isCover}
                className={cn("block size-full cursor-pointer", isCover && "outline-[3px] -outline-offset-[3px] outline-gold")}
              >
                <img src={p.url} alt="" className="size-full object-cover" />
              </button>
              {isCover && (
                <span className="pointer-events-none absolute bottom-1.5 left-1.5 rounded-full bg-gold px-2 text-[11px] font-bold text-charcoal">{c.cover}</span>
              )}
              <button
                type="button"
                onClick={() => remove(p.id)}
                aria-label={`${c.remove} ${n}`}
                className="absolute top-1 right-1 flex size-8 cursor-pointer items-center justify-center rounded-full bg-charcoal/70 text-white after:absolute after:-inset-1.5"
              >
                <CloseIcon size={14} />
              </button>
              {/* Keyboard/touch alternative to drag-and-drop */}
              <div className="absolute right-1 bottom-1 flex gap-1">
                {i > 0 && (
                  <button type="button" onClick={() => move(i, i - 1)} aria-label={`${c.moveLeft} ${n}`} className="light-surface relative flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/85 text-charcoal after:absolute after:-inset-1.5">‹</button>
                )}
                {i < photos.length - 1 && (
                  <button type="button" onClick={() => move(i, i + 1)} aria-label={`${c.moveRight} ${n}`} className="light-surface relative flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/85 text-charcoal after:absolute after:-inset-1.5">›</button>
                )}
              </div>
            </li>
          );
        })}
        {!full && (
          <li>
            <button
              type="button"
              onClick={() => input.current?.click()}
              disabled={uploading}
              aria-busy={uploading}
              aria-label={uploading ? c.uploading : c.addLabel}
              className="flex h-[110px] w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-card border-[1.5px] border-dashed border-gold bg-ivory/60 text-maroon transition-colors hover:bg-gold-soft/40 lg:h-40"
            >
              <span aria-hidden className="flex size-9 items-center justify-center rounded-full bg-gold-soft">
                {uploading ? <span className="text-lg leading-none">…</span> : <PlusIcon size={18} />}
              </span>
              <span className="text-xs font-semibold">{progress ? (progress.total > 1 ? c.uploadingOf(formatNumber(progress.n, lang), formatNumber(progress.total, lang)) : c.uploading) : c.add}</span>
            </button>
          </li>
        )}
      </ul>
      <input ref={input} type="file" accept="image/jpeg,image/png" multiple hidden onChange={(e) => onFiles(e.target.files)} />

      <p className="text-xs text-muted">{!full && max - photos.length > 1 && `${c.pickSeveral} `}{c.note} {photos.length > 1 && c.dragHint}</p>
      {(full || overLimit) && <p className="text-[13px] text-gold-ink">{c.limitReached(formatNumber(max, lang))}</p>}
      {skipped && <p role="status" className="text-[13px] text-gold-ink">{c.someSkipped(formatNumber(max, lang))}</p>}
      {failed.length > 0 && (
        <Alert title={c.errTitle} onDismiss={() => setFailed([])} dismissLabel={c.dismiss}>
          {failed.map((f, i) => (
            <span key={i} className="block break-words">
              {f.name}: {c.errors[f.error]}
            </span>
          ))}
        </Alert>
      )}
    </EditorCard>
  );
}

/* f. Music */
export function MusicSection({ draft, update, tier }: SectionProps) {
  const c = useContent(editorContent).music;
  const cards = useContent(editorContent).cards;
  const { lang, t } = useLanguage();
  const input = useRef<HTMLInputElement>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Built-in songs come from the database (music_tracks): each url is a link to an audio file.
  const [musicTracks, setMusicTracks] = useState<MusicTrack[] | null>(null);
  const preview = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    listMusicTracks().then(setMusicTracks, () => setMusicTracks([]));
    return () => preview.current?.pause();
  }, []);

  function togglePreview(tr: MusicTrack) {
    if (!preview.current) {
      preview.current = new Audio();
      preview.current.onended = () => setPlaying(null);
      preview.current.onerror = () => setPlaying(null);
    }
    const el = preview.current;
    if (playing === tr.id) {
      el.pause();
      setPlaying(null);
      return;
    }
    el.src = tr.url;
    setPlaying(tr.id);
    el.play().catch(() => setPlaying(null));
  }
  const canUpload = PLANS[tier].customMusic;
  const errs = useContent(editorContent).photos;
  const customSelected = !!draft.customMusicName && draft.musicUrl === `custom:${draft.customMusicName}`;
  const [uploading, setUploading] = useState(false);
  async function onFile(file: File | undefined) {
    if (input.current) input.current.value = "";
    setError(null);
    if (!file) return;
    if (!canUpload) return setError(c.premiumOnly);
    if (!file.type.startsWith("audio/")) return setError(c.notAudio);
    if (file.size > MAX_UPLOAD_BYTES) return setError(c.tooBig);
    setUploading(true);
    const r = await uploadMusic(draft.id, file);
    setUploading(false);
    if (!r.ok) return setError(r.error === "premium" ? c.premiumOnly : r.error === "size" ? c.tooBig : r.error === "type" ? c.notAudio : r.error === "fake" ? c.fake : errs.errors[r.error]);
    update({ customMusicName: r.name, musicUrl: r.musicUrl });
  }

  return (
    <div className="flex flex-col gap-4">
      <EditorCard>
      <CardHeader icon={<MusicIcon size={20} />} title={cards.music} />
      <ul aria-label={c.groupLabel} className="flex flex-col gap-2">
        {musicTracks === null && <li><LoadingBlock className="h-14" /></li>}
        {(musicTracks ?? []).map((tr) => {
          const on = draft.musicUrl === tr.url;
          const isPlaying = playing === tr.id;
          return (
            <li key={tr.id} className={cn("flex min-h-14 items-center gap-3 rounded-card border-[1.5px] py-2 pr-3 pl-2", on ? "border-maroon bg-jade-soft/40" : "border-line-strong bg-white")}>
              <button
                type="button"
                onClick={() => togglePreview(tr)}
                aria-label={`${c.play}: ${lang === "km" ? tr.nameKm : tr.nameEn}`}
                aria-pressed={isPlaying}
                className={cn("flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full", on ? "bg-maroon text-white" : "bg-sand text-maroon")}
              >
                {isPlaying ? <span aria-hidden className="text-sm font-bold">❚❚</span> : <PlayIcon size={16} />}
              </button>
              <button
                type="button"
                aria-pressed={on}
                aria-label={`${c.select}: ${lang === "km" ? tr.nameKm : tr.nameEn}`}
                onClick={() => update({ musicUrl: tr.url })}
                className="flex min-h-11 grow cursor-pointer flex-col justify-center text-left"
              >
                <span className="text-sm font-semibold">{lang === "km" ? tr.nameKm : tr.nameEn}</span>
                <span className="text-xs text-muted">
                  {lang === "km" ? tr.styleKm : tr.styleEn} · <span lang="en">{tr.duration}</span>
                </span>
              </button>
              {on && <Badge tone="maroon" className="text-[11px]">{c.selected}</Badge>}
            </li>
          );
        })}
        {draft.customMusicName && (
          <li>
          <button
            type="button"
            aria-pressed={customSelected}
            onClick={() => update({ musicUrl: `custom:${draft.customMusicName}` })}
            className={cn("flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-card border-[1.5px] px-3 py-2 text-left", customSelected ? "border-maroon bg-jade-soft/40" : "border-line-strong bg-white")}
          >
            <span className="grow">
              <span className="block text-sm font-semibold">{c.uploaded}</span>
              <span lang="en" className="block truncate text-xs text-muted">{draft.customMusicName}</span>
            </span>
            {customSelected && <Badge tone="maroon" className="text-[11px]">{c.selected}</Badge>}
          </button>
          </li>
        )}
      </ul>

      <button
        type="button"
        onClick={() => (canUpload ? input.current?.click() : setError(c.premiumOnly))}
        aria-disabled={!canUpload || uploading}
        aria-busy={uploading}
        aria-describedby="song-note"
        className={cn(
          "flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-card border-[1.5px] border-dashed border-gold bg-white px-4 font-semibold text-maroon",
          !canUpload && "opacity-70",
        )}
      >
        <span aria-hidden className="text-lg">♪</span>
        {uploading ? errs.uploading : c.upload}
        <Badge tone="maroon" className="text-[11px]">{t.tier.premium}</Badge>
      </button>
      <p id="song-note" className="text-xs leading-[1.6] text-muted">{c.uploadNote}</p>
      <input ref={input} type="file" accept="audio/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
      {error && <Alert onDismiss={() => setError(null)} dismissLabel={t.common.close}>{error}</Alert>}
      </EditorCard>

      <EditorCard>
        <CardHeader icon={<PlayIcon size={16} />} title={cards.playback} tone="gold" />
        <div className="flex items-center justify-between gap-3">
        <div>
          <div id="mute-label" className="text-sm font-semibold">{c.muteDefault}</div>
          <div id="mute-hint" className="text-xs text-muted">{c.muteHint}</div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={draft.musicMutedDefault}
          aria-labelledby="mute-label"
          aria-describedby="mute-hint"
          onClick={() => update((d) => ({ musicMutedDefault: !d.musicMutedDefault }))}
          className={cn("relative h-8 w-[52px] shrink-0 cursor-pointer rounded-full transition-colors after:absolute after:-inset-1.5", draft.musicMutedDefault ? "bg-jade" : "bg-line-strong")}
        >
          <span aria-hidden className={cn("light-surface absolute top-1 size-6 rounded-full bg-white transition-[left]", draft.musicMutedDefault ? "left-6" : "left-1")} />
        </button>
        </div>
      </EditorCard>
    </div>
  );
}

/* g. Gift */
export function GiftSection({ draft, update }: SectionProps) {
  const c = useContent(editorContent).gift;
  const cards = useContent(editorContent).cards;
  const errs = useContent(editorContent).photos;
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<UploadError | null>(null);

  const [uploading, setUploading] = useState(false);
  async function onFile(file: File | undefined) {
    if (input.current) input.current.value = "";
    setError(null);
    if (!file) return;
    setUploading(true);
    const result = await uploadGiftQr(draft.id, file);
    setUploading(false);
    if (!result.ok) return setError(result.error);
    update({ giftQrUrl: result.url });
  }

  return (
    <div className="flex flex-col gap-4">
      <EditorCard>
        <CardHeader icon={<GiftIcon size={20} />} title={cards.gift} />
        <div className="flex flex-col items-center gap-3 lg:flex-row lg:items-center lg:gap-5">
        <p className="text-center text-[13px] text-muted lg:order-2 lg:text-left lg:text-sm">{c.hint}</p>
        <div className="light-surface w-[180px] shrink-0 rounded-card border border-line bg-white p-3">
          {draft.giftQrUrl ? (
            <img src={draft.giftQrUrl} alt={c.qrAlt} className="w-full rounded-md" />
          ) : (
            <>
              <div className="rounded-t-md bg-khqr p-1 text-center text-xs font-bold text-white">KHQR</div>
              <MockQr className="pt-2 pb-1 opacity-40" />
              <div className="text-center text-[11px] text-ink-soft">{c.sample}</div>
            </>
          )}
        </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" fullWidth disabled={uploading} onClick={() => input.current?.click()}>
            {uploading ? errs.uploading : draft.giftQrUrl ? c.replace : c.upload}
          </Button>
          {draft.giftQrUrl && (
            <Button variant="ghost" onClick={() => update({ giftQrUrl: null })}>{c.remove}</Button>
          )}
        </div>
        <input ref={input} type="file" accept="image/jpeg,image/png" hidden onChange={(e) => onFile(e.target.files?.[0])} />
        {error && (
          <Alert title={errs.errTitle} onDismiss={() => setError(null)} dismissLabel={errs.dismiss}>
            {errs.errors[error]}
          </Alert>
        )}
      </EditorCard>
      <EditorCard>
        <CardHeader icon={<EditIcon size={18} />} title={cards.note} tone="gold" />
        <div className="grid gap-3 lg:grid-cols-2">
          <TextArea id="gift-km" lang="km" label={c.noteKm} value={draft.giftNoteKm ?? ""} onChange={(e) => update({ giftNoteKm: e.target.value || null })} />
          <TextArea id="gift-en" lang="en" label={c.noteEn} value={draft.giftNoteEn ?? ""} onChange={(e) => update({ giftNoteEn: e.target.value || null })} />
        </div>
      </EditorCard>
    </div>
  );
}

