import type { Country } from "@/lib/country";

type CountrySelectProps = {
  country: Country;
  onSelect: (country: Country) => void;
};

export function CountrySelect({ country, onSelect }: CountrySelectProps) {
  return (
    <button
      className="cursor-pointer w-full flex items-center p-4 border bg-blue-200"
      onClick={() => onSelect(country)}
    >
      <div className="flex flex-col flex-1">
        <span>{country.name}</span>⚫
        <span>Population {country.population.toLocaleString("en-US")}</span>
      </div>
    </button>
  );
}
