// Literal and, where corrected, natural English translations for each week.
export type WeekTranslations = Record<string, string[]>;

export async function translationsForWeek(week: number): Promise<WeekTranslations> {
  switch (week) {
    case 1:
      return (await import("./week-translations/week1.json")).default;
    case 2:
      return (await import("./week-translations/week2.json")).default;
    case 3:
      return (await import("./week-translations/week3.json")).default;
    case 4:
      return (await import("./week-translations/week4.json")).default;
    case 5:
      return (await import("./week-translations/week5.json")).default;
    case 6:
      return (await import("./week-translations/week6.json")).default;
    case 7:
      return (await import("./week-translations/week7.json")).default;
    case 8:
      return (await import("./week-translations/week8.json")).default;
    case 9:
      return (await import("./week-translations/week9.json")).default;
    case 10:
      return (await import("./week-translations/week10.json")).default;
    case 11:
      return (await import("./week-translations/week11.json")).default;
    case 12:
      return (await import("./week-translations/week12.json")).default;
    case 13:
      return (await import("./week-translations/week13.json")).default;
    case 14:
      return (await import("./week-translations/week14.json")).default;
    case 15:
      return (await import("./week-translations/week15.json")).default;
    case 16:
      return (await import("./week-translations/week16.json")).default;
    case 17:
      return (await import("./week-translations/week17.json")).default;
    case 18:
      return (await import("./week-translations/week18.json")).default;
    case 19:
      return (await import("./week-translations/week19.json")).default;
    case 20:
      return (await import("./week-translations/week20.json")).default;
    default:
      return {};
  }
}
