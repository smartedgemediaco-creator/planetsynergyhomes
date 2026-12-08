"use client";

import { Trash2 } from "lucide-react";

export function DeleteForm({
  action,
  id,
  message = "Are you sure you want to delete this item? This cannot be undone.",
  label = "Delete",
}: {
  action: (formData: FormData) => void | Promise<void>;
  id: number;
  message?: string;
  label?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(message)) {
          e.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 transition-colors hover:text-rose-700"
      >
        <Trash2 className="h-3.5 w-3.5" /> {label}
      </button>
    </form>
  );
}
