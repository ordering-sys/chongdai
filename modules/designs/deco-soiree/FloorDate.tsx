import { formatEnglishDate, khmerDateParts, monthName, toKhmerNumerals } from "@/lib/khmer";

/** The day, large, in the middle of the ballroom's floor, upright whatever the camera does. The full date stands in the panel under it. */
export function FloorDate({ date }: { date: string }) {
  const day = Number(date.slice(8, 10)), month = Number(date.slice(5, 7)), year = date.slice(0, 4);
  return (
    <>
      <span lang="km"><small>{khmerDateParts(date).weekday}</small><b className="font-moul">{toKhmerNumerals(day)}</b><small>{monthName(month - 1, "km")} {toKhmerNumerals(year)}</small></span>
      <span lang="en" className="font-serif"><small>{formatEnglishDate(date).split(/[ ,]/)[0]}</small><b>{day}</b><small>{monthName(month - 1, "en")} {year}</small></span>
    </>
  );
}
