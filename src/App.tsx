import "./index.css";

import { CountrySelect } from "./components/CountrySelect";
import { countries } from "./lib/countries";
import { useCallback, useRef, useState } from "react";
import { shuffleArray } from "./lib/utils";
import type { Country } from "./lib/country";

const [initialLeft, initialRight, ...remainingList] = shuffleArray(countries);

export function App() {
  const [left, setLeft] = useState<Country>(initialLeft!);
  const [right, setRight] = useState<Country>(initialRight!);

  const b = countries[1]!;

  type Side = "left" | "right";
  const getCountrySide = useCallback(
    (id: string): Side | null => {
      if (left.id === id) return "left";
      if (right.id === id) return "right";
      return null;
    },
    [left, right, setLeft, setRight],
  );
  const getCountryOnSide = useCallback(
    (side: Side): Country => {
      if (side === "left") return left;
      return right;
    },
    [left, right, setLeft, setRight],
  );
  const setSide = useCallback(
    (side: Side, country: Country) => {
      if (side === "left") setLeft(country);
      else setRight(country);
    },
    [left, right, setLeft, setRight],
  );
  const setOtherSide = useCallback(
    (side: Side, country: Country) => {
      if (side === "right") setLeft(country);
      else setRight(country);
    },
    [left, right, setLeft, setRight],
  );

  const handleSelect = useCallback(
    (country: Country) => {
      const side = getCountrySide(country.id);
      if (side === null) return;

      const next = remainingList.pop();
      if (!next) {
        const url = getCountryOnSide(side)?.wikipediaPage.replace(
          "Demographics_of_",
          "",
        );
        if (url) window.location.href = url;
        return;
      }

      setOtherSide(side, next);
    },
    [left, right, setLeft, setRight, setOtherSide],
  );

  return (
    <div className="flex-1 grid grid-cols-[1fr_1fr] grid-rows-[auto_1fr_auto] place-items-stretch">
      <div className="col-span-full bg-stone-900 p-4 flex items-center gap-4">
        <h1 className="text-orange-200 text-lg font-bold">Where's home?</h1>
        <span className="text-gray-300">
          Click the country that feels right to you to find your home.
        </span>
      </div>
      <div className="flex" key={left.id}>
        <iframe
          src={left.wikipediaPage.replace("Demographics_of_", "")}
          className="flex-1"
        />
      </div>
      <div className="flex" key={right.id}>
        <iframe
          src={right.wikipediaPage.replace("Demographics_of_", "")}
          className="flex-1"
        />
      </div>
      <CountrySelect country={left} onSelect={handleSelect} />
      <CountrySelect country={right} onSelect={handleSelect} />
    </div>
  );
}

export default App;
