"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import type { Category } from "@/lib/api";

type Props = {
  categories: Category[];
  id: string;
  placeholder: string;
  name?: string;
  required?: boolean;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
};

export function CategoryCombobox({
  categories,
  id,
  placeholder,
  name,
  required,
  value,
  defaultValue,
  onValueChange,
}: Props) {
  return (
    <Combobox
      name={name}
      required={required}
      items={categories.map((category) => category.name)}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
    >
      <ComboboxInput
        id={id}
        className="w-full min-w-0"
        placeholder={placeholder}
        showClear
      />
      <ComboboxContent>
        <ComboboxEmpty>No categories found.</ComboboxEmpty>
        <ComboboxList>
          {(name: string) => (
            <ComboboxItem key={name} value={name}>
              {name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
