import { XMarkIcon } from "@heroicons/react/24/outline";
import { useId, type ReactNode, type RefObject } from "react";
import { t } from "../../i18n/vi/i18n3";
import { controlClass } from "../../styles/workspaceClasses";

interface BaseModalProps {
  id: string;
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  icon?: ReactNode;
  busy?: boolean;
  onClose?: () => void;
  children: ReactNode;
}

export function BaseModal({ id, dialogRef, title, icon, busy, onClose, children }: BaseModalProps) {
  const titleId = useId();

  const close = () => {
    if (!busy) dialogRef.current?.close();
  };

  return (
    <dialog
      id={id}
      ref={dialogRef}
      aria-labelledby={titleId}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--panel-dark)] p-0 text-[var(--text)] shadow-xl backdrop:bg-black/60"
      onClose={onClose}
      onCancel={(event) => { if (busy) event.preventDefault(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
    >
      <div>
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--panel)] px-4 py-3 sm:px-5">
          <h2 id={titleId} className="flex items-center gap-2 font-heading text-lg font-semibold">
            {icon}
            {title}
          </h2>
          <button
            type="button"
            className={`${controlClass} size-8 bg-[var(--panel-dark)] !p-0`}
            aria-label={t("common.close")}
            onClick={close}
            disabled={busy}
          >
            <XMarkIcon className="size-5" />
          </button>
        </header>
        <div className="p-4 sm:p-5">{children}</div>
      </div>
    </dialog>
  );
}
