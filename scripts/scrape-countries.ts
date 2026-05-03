import { readFileSync } from "fs";
import { parseHTML } from "linkedom/cached";
import { logCountries, type Country } from "../src/lib/country";
import { randomUUID } from "crypto";

/** Path to HTML for the page Wikipedia page https://en.wikipedia.org/wiki/List_of_countries_and_dependencies_by_population */
const markupFile = "countries.html";
const markup = readFileSync(markupFile, { encoding: "utf-8" });
const { document } = parseHTML(markup);

const tbodySelector =
  "#mw-content-text > div.mw-content-ltr.mw-parser-output > table > tbody";

const tbody = document.querySelector(tbodySelector)!;

const countries: Country[] = [];
for (let i = 2; i <= tbody.children.length; i++) {
  const row = tbody.querySelector(`tr:nth-child(${i})`)!;
  ("#mw-content-text > div.mw-content-ltr.mw-parser-output > table > tbody > tr:nth-child(2) > td:nth-child(1) > a");
  const link = row.querySelector("td:nth-child(1) > a");
  const name = link?.textContent.trim() ?? "!!!!INVALID NAME!!!!";
  const href =
    link?.attributes.getNamedItem("href")?.value ?? "!!!!INVALID URL!!!!";

  const population = parseInt(
    row.querySelector("td:nth-child(2)")?.textContent.replaceAll(/\D/g, "") ||
      "-999999999",
  );

  countries.push({ id: randomUUID(), name, population, wikipediaPage: href });
}

logCountries(countries);

await Bun.file("countries.json").write(JSON.stringify(countries, null, 2));

console.log("\nwrote country data to ./countries.json");
