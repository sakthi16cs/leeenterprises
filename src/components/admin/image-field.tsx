"use client";

import { useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { uploadMedia } from "@/app/admin/actions/media";
import { Button, Field } from "@/components/admin/ui";

export function ImageField({
  label,
  name,
  value,
  onChange,
  folder = "media",
  required,
}: {
  label: string;
  name?: string;
  value: string;
  onChange: (src: string) => void;
  folder?: string;
  required?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function onFile(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.set("file", file);
      fd.set("folder", folder);
      const result = await uploadMedia(fd);
      onChange(result.src);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <Field label={label} error={error}>
      {name && <input type="hidden" name={name} value={value} required={required} />}
      <div className="flex flex-wrap items-start gap-4">
        <div className="relative h-28 w-40 overflow-hidden rounded-xl bg-mist ring-1 ring-navy-900/10">
          {value ? (
            <Image src={value} alt="" fill className="object-cover" sizes="160px" />
          ) : (
            <div className="grid size-full place-items-center text-navy-900/30">
              <ImagePlus className="size-7" />
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-navy-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-brand-500">
            {uploading ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
            {uploading ? "Uploading…" : value ? "Replace image" : "Upload image"}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={uploading}
              onChange={(e) => {
                void onFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
          {value && (
            <Button type="button" size="sm" variant="ghost" onClick={() => onChange("")}>
              <Trash2 className="size-3.5" /> Remove
            </Button>
          )}
          {value && <p className="max-w-xs truncate font-mono text-[10px] text-navy-900/40">{value}</p>}
        </div>
      </div>
    </Field>
  );
}
