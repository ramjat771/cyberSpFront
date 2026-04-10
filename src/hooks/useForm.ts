import { useState } from "react";
import type { FormValues } from "../types/formTypes";

type InputEvent =
  | React.ChangeEvent<HTMLInputElement>
  | React.ChangeEvent<HTMLTextAreaElement>
  | React.ChangeEvent<HTMLSelectElement>;

export const useForm = (initialValues: FormValues) => {
  const [values, setValues] = useState<FormValues>(initialValues);

  const handleChange = (e: InputEvent) => {
    const target = e.target;
    const name = target.name as keyof FormValues;

    if (target instanceof HTMLInputElement && target.type === "file") {
      const file = target.files?.[0] ?? null;

      setValues((prev) => ({
        ...prev,
        [name]: file,
      }));
    } else {
      setValues((prev) => ({
        ...prev,
        [name]: target.value,
      }));
    }
  };

  return { values, handleChange };
};