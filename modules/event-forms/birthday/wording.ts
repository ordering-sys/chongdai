import type { BirthdayRelation } from "@/lib/event-types";
import { toKhmerNumerals } from "@/lib/khmer";
import type { Invitation } from "@/lib/mock-data";

const RELATION: Record<Exclude<BirthdayRelation, "">, { km: string; en: string }> = {
  son: { km: "កូនប្រុសយើងខ្ញុំ", en: "our son" },
  daughter: { km: "កូនស្រីយើងខ្ញុំ", en: "our daughter" },
  father: { km: "ឪពុកយើងខ្ញុំ", en: "our father" },
  mother: { km: "ម្ដាយយើងខ្ញុំ", en: "our mother" },
  grandfather: { km: "ជីតាយើងខ្ញុំ", en: "our grandfather" },
  grandmother: { km: "ជីដូនយើងខ្ញុំ", en: "our grandmother" },
};

export type BirthdayLine = { km: string; en: string } | null;

/**
 * The optional lines of a birthday invitation, in reading order round the name: who the person is to the
 * hosts, [name], the age, who invites. Each is null when the host left it out. For the form and the designs.
 */
export function birthdayLines(inv: Pick<Invitation, "relation" | "age" | "hostsKm" | "hostsEn">): Record<"relation" | "age" | "hosts", BirthdayLine> {
  const hostsKm = inv.hostsKm.trim();
  const hostsEn = inv.hostsEn.trim();
  return {
    relation: inv.relation ? RELATION[inv.relation] : null,
    age: inv.age ? { km: `គម្រប់អាយុ ${toKhmerNumerals(inv.age)} ឆ្នាំ`, en: `Turning ${inv.age}` } : null,
    hosts: hostsKm || hostsEn ? { km: `ដោយសេចក្ដីគោរពពី ${hostsKm || hostsEn}`, en: `With respect from ${hostsEn || hostsKm}` } : null,
  };
}

/** The age typed by a host, in Khmer or Western digits: a number, null when empty, or undefined if it can't be an age. */
export function parseAge(text: string): number | null | undefined {
  const digits = text.trim().replace(/[០-៩]/g, (d) => String(d.charCodeAt(0) - 0x17e0));
  if (!digits) return null;
  const age = Number(digits);
  return /^\d{1,3}$/.test(digits) && age >= 1 && age <= 120 ? age : undefined;
}
