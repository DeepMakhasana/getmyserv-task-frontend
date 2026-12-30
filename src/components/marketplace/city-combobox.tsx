"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import type { City } from "@/lib/api";

export function CityCombobox({ cities, defaultValue }: { cities: City[]; defaultValue?: string }) {
  return (
    <Combobox name="city" required items={cities.map((city) => city.name)} defaultValue={defaultValue ?? null}>
      <ComboboxInput id="city" className="w-full min-w-0" placeholder="Search cities" showClear />
      <ComboboxContent>
        <ComboboxEmpty>No cities found.</ComboboxEmpty>
        <ComboboxList>
          {(name: string) => <ComboboxItem key={name} value={name}>{name}</ComboboxItem>}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
