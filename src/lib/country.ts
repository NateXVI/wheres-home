import { styleText } from "util";

export type Country = {
  id: string;
  name: string;
  population: number;
  wikipediaPage: string;
};

export function logCountries(countries: Country[]) {
  const separator = "|";
  const padding = " ".repeat(1);
  const nameWidth = countries.reduce<number>(
    (w, country) => Math.max(w, country.name.length),
    4,
  );
  const populationWidth = 13;

  const pad = (str: string) => padding + str + padding;
  const b = (str: string) => styleText("bold", str);
  const dim = (str: string) => styleText("dim", str);

  console.log(
    `${separator}${b(pad("Name".padEnd(nameWidth, " ")))}${separator}${padding}${b("Population".padEnd(populationWidth, " "))}${padding}${separator}${padding}${b("Wikipedia Page")}`,
  );
  countries.forEach((c) => {
    console.log(
      `${dim(separator)}${styleText(["bold"], pad(c.name.padEnd(nameWidth, " ")))}${dim(separator)}${pad(styleText(["green"], c.population.toLocaleString("en-US").padStart(populationWidth, " ")))}${dim(separator)}${padding}${styleText(["blue", "underline"], c.wikipediaPage)}`,
    );
  });
}
