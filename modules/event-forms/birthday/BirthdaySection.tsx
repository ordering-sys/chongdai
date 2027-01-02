"use client";

import { Select } from "@/components/ui/Select";
import { GiftIcon, UserIcon } from "@/components/ui/Icons";
import { BIRTHDAY_RELATIONS, eventType } from "@/lib/event-types";
import { useContent, useLanguage } from "@/lib/i18n";
import { formatNumber } from "@/lib/khmer";
import { CardHeader, EditorCard, LabelledField, TextField } from "@/modules/editor/components/fields";
import type { SectionProps } from "@/modules/editor/components/Sections";
import { editorContent } from "@/modules/editor/content";
import { birthdayContent } from "./content";
import { birthdayLines, parseAge } from "./wording";

/** The editor's first step for a birthday: one name, and optionally the relation, the age and who invites. */
export function BirthdaySection({ draft, update }: SectionProps) {
  const c = useContent(birthdayContent);
  const req = useContent(editorContent).required;
  const { lang } = useLanguage();
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <EditorCard>
          <CardHeader icon={<GiftIcon size={20} />} title={c.person} />
          <TextField id="birthday-km" requiredLabel={req} label={c.nameKm} lang="km" maxLength={100} placeholder={c.nameKmExample} value={draft.mainNameKm} onChange={(e) => update({ mainNameKm: e.target.value })} />
          <TextField id="birthday-en" requiredLabel={req} label={c.nameEn} lang="en" maxLength={100} autoCapitalize="words" placeholder={c.nameEnExample} value={draft.mainNameEn} onChange={(e) => update({ mainNameEn: e.target.value })} />
          <LabelledField id="birthday-relation" label={`${c.relation} (${c.optional})`}>
            {(labelId) => (
              <Select
                labelledBy={labelId}
                value={draft.relation}
                onChange={(relation) => update({ relation })}
                options={BIRTHDAY_RELATIONS.map((value) => ({ value, label: c.relations[value] }))}
              />
            )}
          </LabelledField>
          <div>
            <TextField
              id="birthday-age"
              label={`${c.age} (${c.optional})`}
              inputMode="numeric"
              autoComplete="off"
              aria-describedby="birthday-age-help"
              placeholder={c.ageExample}
              value={draft.age === null ? "" : formatNumber(draft.age, lang)}
              onChange={(e) => {
                const age = parseAge(e.target.value);
                if (age !== undefined) update({ age });
              }}
            />
            <p id="birthday-age-help" className="mt-1 text-xs leading-[1.7] text-muted">{c.ageHelp}</p>
          </div>
        </EditorCard>
        <EditorCard className="self-start">
          <CardHeader icon={<UserIcon size={20} />} title={`${c.hosts} (${c.optional})`} tone="gold" />
          <TextField id="hosts-km" label={c.hostsKm} lang="km" maxLength={200} placeholder={c.hostsKmExample} value={draft.hostsKm} onChange={(e) => update({ hostsKm: e.target.value })} />
          <TextField id="hosts-en" label={c.hostsEn} lang="en" maxLength={200} autoCapitalize="words" placeholder={c.hostsEnExample} value={draft.hostsEn} onChange={(e) => update({ hostsEn: e.target.value })} />
          <p className="text-xs leading-[1.7] text-muted">{c.hostsHelp}</p>
        </EditorCard>
      </div>
      <Wording draft={draft} label={c.showsAs} />
    </div>
  );
}

/** How the words read on the invitation, Khmer first. Hidden until there is a name. */
function Wording({ draft, label }: { draft: SectionProps["draft"]; label: string }) {
  const { inviteKm, inviteEn } = eventType("birthday");
  const { relation, age, hosts } = birthdayLines(draft);
  const km = draft.mainNameKm.trim();
  const en = draft.mainNameEn.trim();
  return (
    <div aria-live="polite">
      {(km || en) && (
        <div className="rounded-2xl bg-jade-soft/60 px-4 py-3.5 text-center">
          <div className="text-xs text-muted">{label}</div>
          {km && (
            <div lang="km" className="mt-1 text-sm leading-[1.8] text-ink-soft">
              <p>{inviteKm}</p>
              {relation && <p>{relation.km}</p>}
              <p className="text-[17px] font-semibold text-maroon lg:text-lg">{km}</p>
              {age && <p>{age.km}</p>}
              {hosts && <p>{hosts.km}</p>}
            </div>
          )}
          {en && (
            <p lang="en" className="mt-1.5 text-xs leading-[1.7] text-muted lg:text-[13px]">
              {[`${inviteEn}${relation ? ` ${relation.en},` : ""} ${en}`, age?.en, hosts?.en].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
