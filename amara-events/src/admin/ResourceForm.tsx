import { FormEvent, useState } from "react";
import { FieldConfig } from "./resourceConfigs";

type RowValues = Record<string, unknown>;

interface ResourceFormProps {
  fields: FieldConfig[];
  initialValues: RowValues;
  onCancel: () => void;
  onSubmit: (values: RowValues) => Promise<void>;
}

function toFormValue(type: FieldConfig["type"], value: unknown): string | boolean {
  if (type === "boolean") return Boolean(value);
  if (type === "array-lines") {
    return Array.isArray(value) ? value.join("\n") : "";
  }
  if (value === null || value === undefined) return "";
  return String(value);
}

export function ResourceForm({
  fields,
  initialValues,
  onCancel,
  onSubmit,
}: ResourceFormProps) {
  const [values, setValues] = useState<RowValues>(() => {
    const initial: RowValues = {};
    fields.forEach((f) => {
      initial[f.key] = toFormValue(f.type, initialValues[f.key]);
    });
    return initial;
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function setValue(key: string, value: unknown) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload: RowValues = {};
      fields.forEach((f) => {
        const raw = values[f.key];
        if (f.type === "number") {
          payload[f.key] = raw === "" ? 0 : Number(raw);
        } else if (f.type === "boolean") {
          payload[f.key] = Boolean(raw);
        } else if (f.type === "array-lines") {
          payload[f.key] = String(raw)
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean);
        } else {
          payload[f.key] = raw;
        }
      });
      await onSubmit(payload);
    } catch (err) {
      console.error(err);
      setError("Couldn't save this — please check the fields and try again.");
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 border border-charcoal/10 bg-white p-6 sm:grid-cols-2 sm:p-8"
    >
      {fields.map((field) => {
        const isWide =
          field.type === "textarea" ||
          field.type === "long-textarea" ||
          field.type === "array-lines";

        return (
          <label
            key={field.key}
            className={`flex flex-col gap-1.5 ${isWide ? "sm:col-span-2" : ""}`}
          >
            <span className="font-sans text-xs font-semibold uppercase tracking-widest2 text-charcoal/60">
              {field.label}
              {field.required ? " *" : ""}
            </span>

            {field.type === "boolean" ? (
              <label className="mt-1 inline-flex w-fit items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(values[field.key])}
                  onChange={(e) => setValue(field.key, e.target.checked)}
                  className="h-4 w-4 accent-gold"
                />
                <span className="font-sans text-sm text-charcoal/70">
                  {values[field.key] ? "Yes" : "No"}
                </span>
              </label>
            ) : field.type === "textarea" || field.type === "array-lines" ? (
              <textarea
                required={field.required}
                rows={field.type === "array-lines" ? 4 : 3}
                value={String(values[field.key] ?? "")}
                onChange={(e) => setValue(field.key, e.target.value)}
                className="border border-charcoal/15 px-3 py-2 font-sans text-sm text-charcoal focus:border-gold focus:outline-none"
              />
            ) : field.type === "long-textarea" ? (
              <textarea
                required={field.required}
                rows={8}
                value={String(values[field.key] ?? "")}
                onChange={(e) => setValue(field.key, e.target.value)}
                className="border border-charcoal/15 px-3 py-2 font-sans text-sm text-charcoal focus:border-gold focus:outline-none"
              />
            ) : (
              <input
                required={field.required}
                type={field.type === "number" ? "number" : "text"}
                value={String(values[field.key] ?? "")}
                onChange={(e) => setValue(field.key, e.target.value)}
                className="border border-charcoal/15 px-3 py-2 font-sans text-sm text-charcoal focus:border-gold focus:outline-none"
              />
            )}
            {field.helpText && (
              <span className="font-sans text-xs text-charcoal/40">
                {field.helpText}
              </span>
            )}
          </label>
        );
      })}

      {error && (
        <p className="font-sans text-sm text-red-600 sm:col-span-2">{error}</p>
      )}

      <div className="flex gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={saving}
          className="btn-fill disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="font-sans text-xs font-semibold uppercase tracking-widest2 text-charcoal/60 hover:text-charcoal"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
