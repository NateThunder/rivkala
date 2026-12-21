import { useState } from "react";
import type { MediaAsset } from "@/backend/types/admin";
import type { ApiEnvelope } from "@/admin/api";
import styles from "@/admin/styles/admin.module.css";

type IconName = "arrowDown" | "arrowUp" | "close" | "delete" | "edit" | "menu" | "plus";

export function Icon({ name }: { name: IconName }) {
  if (name === "menu") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    );
  }

  if (name === "close") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    );
  }

  if (name === "plus") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 5v14M5 12h14" />
      </svg>
    );
  }

  if (name === "edit") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 20h9" />
        <path d="m16.5 3.5 4 4L8 20H4v-4L16.5 3.5Z" />
      </svg>
    );
  }

  if (name === "delete") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      {name === "arrowUp" ? <path d="m12 5-6 6M12 5l6 6M12 5v14" /> : null}
      {name === "arrowDown" ? <path d="m12 19 6-6M12 19l-6-6M12 19V5" /> : null}
    </svg>
  );
}

function IconButton({
  disabled,
  icon,
  label,
  onClick,
  tone = "neutral",
}: {
  disabled?: boolean;
  icon: IconName;
  label: string;
  onClick: () => void;
  tone?: "danger" | "neutral";
}) {
  return (
    <button
      aria-label={label}
      className={`${styles.iconButton} ${tone === "danger" ? styles.iconButtonDanger : ""}`}
      data-tooltip={label}
      disabled={disabled}
      title={label}
      type="button"
      onClick={onClick}
    >
      <Icon name={icon} />
    </button>
  );
}

export function RowActions({
  disableDown,
  disableUp,
  onDelete,
  onEdit,
  onMoveDown,
  onMoveUp,
}: {
  disableDown: boolean;
  disableUp: boolean;
  onDelete: () => void;
  onEdit: () => void;
  onMoveDown: () => void;
  onMoveUp: () => void;
}) {
  return (
    <div className={styles.rowActions}>
      <IconButton disabled={disableUp} icon="arrowUp" label="Move up" onClick={onMoveUp} />
      <IconButton disabled={disableDown} icon="arrowDown" label="Move down" onClick={onMoveDown} />
      <IconButton icon="edit" label="Edit" onClick={onEdit} />
      <IconButton icon="delete" label="Delete" tone="danger" onClick={onDelete} />
    </div>
  );
}

export function UploadButton({
  bucket,
  label,
  onUploaded,
}: {
  bucket: "music" | "epk-photos" | "epk-pdf";
  label: string;
  onUploaded: (asset: MediaAsset) => void;
}) {
  const [pending, setPending] = useState(false);
  const accept = bucket === "epk-pdf" ? "application/pdf" : "image/png,image/jpeg,image/webp,image/avif";

  async function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setPending(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch(`/api/admin/upload?bucket=${bucket}`, {
        method: "POST",
        body,
      });
      const json = (await response.json().catch(() => null)) as ApiEnvelope<MediaAsset> | null;
      if (!response.ok) throw new Error(json?.error || "Upload failed");
      onUploaded(json?.data as MediaAsset);
    } finally {
      setPending(false);
      input.value = "";
    }
  }

  return (
    <label className={styles.uploadButton}>
      {pending ? "Uploading..." : label}
      <input accept={accept} disabled={pending} type="file" onChange={onChange} />
    </label>
  );
}

