import { FC, useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Category as CategoryType } from "@prisma/client";
import {
  Control,
  Controller,
  FieldErrors,
  RegisterOptions,
} from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getAllCategories } from "@/app/_lib/actions/category.actions";
import { EventFormValues } from "@/app/admin/events/_components/EventForm/EventFormProvider";

interface CategoryPickerProps {
  control: Control<EventFormValues>;
  isSubmitting: boolean;
  errors: FieldErrors<EventFormValues>;
  rules?: RegisterOptions<EventFormValues, "categories">;
}

/**
 * Multi-select for an event's categories. Looks like the other dropdowns in
 * the form, but opens a checklist so an event can sit in more than one
 * (a sound bath that is also a meditation class).
 */
const CategoryPicker: FC<CategoryPickerProps> = ({
  control,
  errors,
  isSubmitting,
  rules,
}) => {
  const [categories, setCategories] = useState<CategoryType[]>([]);

  useEffect(() => {
    void (async () => {
      const categoryList = await getAllCategories();
      categoryList && setCategories(categoryList as CategoryType[]);
    })();
  }, []);

  return (
    <Controller
      control={control}
      name="categories"
      rules={rules}
      render={({ field }) => {
        const selected: string[] = field.value ?? [];
        const selectedNames = categories
          .filter((category) => selected.includes(category.id))
          .map((category) => category.name);

        const toggle = (id: string, checked: boolean) => {
          field.onChange(
            checked
              ? [...selected, id]
              : selected.filter((selectedId) => selectedId !== id),
          );
        };

        return (
          <FormField
            label="Categories"
            error={errors.categories?.message}
            required={!!rules?.required}
          >
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onBlur={field.onBlur}
                  className="flex h-9 w-full items-center justify-between gap-2 whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span
                    className={
                      selectedNames.length > 0
                        ? "truncate"
                        : "truncate text-muted-foreground"
                    }
                  >
                    {selectedNames.length > 0
                      ? selectedNames.join(", ")
                      : "Select one or more"}
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="start"
                className="w-(--radix-popover-trigger-width) p-1"
              >
                {categories.length === 0 ? (
                  <p className="px-2 py-1.5 text-sm text-muted-foreground">
                    No categories yet
                  </p>
                ) : (
                  categories.map((category) => (
                    <label
                      key={category.id}
                      className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
                    >
                      <Checkbox
                        checked={selected.includes(category.id)}
                        onCheckedChange={(checked) =>
                          toggle(category.id, checked === true)
                        }
                      />
                      {category.name}
                    </label>
                  ))
                )}
              </PopoverContent>
            </Popover>
          </FormField>
        );
      }}
    />
  );
};

export default CategoryPicker;
