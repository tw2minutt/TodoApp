import { ClipboardDocumentListIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useId, useRef, useState } from "react";
import { TodoEditorForm } from "./TodoEditorForm";
import type { CreateTodoDto } from "../../../api/workspace/todos/todo.dto";
import { t } from "../../../i18n/vi/i18n3";
import { BaseModal } from "../../../components";
import { primaryClass } from "../../../styles/workspaceClasses";

interface TodoFormProps {
  onAdd: (input: CreateTodoDto) => Promise<boolean>;
  disabled: boolean;
}

export default function TodoForm({ onAdd, disabled }: TodoFormProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const [formVersion, setFormVersion] = useState(0);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        className={`${primaryClass} self-start`}
        type="button"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        disabled={disabled}
        onClick={() => dialogRef.current?.showModal()}
      >
        <PlusIcon className="size-4" /> {t("todo.addButton")}
      </button>
      <BaseModal
        id={dialogId}
        dialogRef={dialogRef}
        title={t("todo.addLabel")}
        icon={<ClipboardDocumentListIcon className="size-5 shrink-0 text-[var(--accent)]" />}
        busy={disabled}
        onClose={() => setFormVersion((version) => version + 1)}
      >
        <TodoEditorForm key={formVersion} busy={disabled} onSave={onAdd} onCancel={close} />
      </BaseModal>
    </>
  );
}
