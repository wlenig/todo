"use client";

import { useRef, type Ref } from "react";
import type { Todo, TodoDraft } from "@/lib/types";
import { validateTodoDraft } from "@/lib/validation";

type TodoDialogProps = {
    ref?: Ref<HTMLDialogElement>,
    initial?: Todo,
    onSubmit: (draft: TodoDraft) => void,
    onDelete?: () => void,
};

const TodoDialog = ({ ref, initial, onSubmit, onDelete }: TodoDialogProps) => {
    const formRef = useRef<HTMLFormElement>(null);

    const handleAction = (formData: FormData) => {
        const draft = validateTodoDraft({
            title: formData.get("title")?.toString(),
            description: formData.get("description")?.toString(),
        });
        if (!draft) return;
        onSubmit(draft);
    };

    return (
        <dialog
            ref={ref}
            onClose={() => formRef.current?.reset()}
            className="m-auto p-4 w-full max-w-md rounded-xl backdrop:bg-black/40"
        >
            <form
                ref={formRef}
                key={initial?.id ?? "new"}
                action={handleAction}
                className="flex flex-col gap-2"
            >
                <input
                    name="title"
                    placeholder="Title"
                    defaultValue={initial?.title ?? ""}
                    required
                    pattern=".*\S.*"
                    title="Title can't be blank"
                    className="border p-1"
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    defaultValue={initial?.description ?? ""}
                    className="border p-1"
                />
                <div className="flex gap-2 justify-end">
                    {onDelete && (
                        <button type="button" onClick={onDelete} className="mr-auto">
                            Delete
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={(e) => e.currentTarget.closest("dialog")?.close()}
                    >
                        Cancel
                    </button>
                    <button type="submit">{initial ? "Save" : "Add"}</button>
                </div>
            </form>
        </dialog>
    );
};

export default TodoDialog;
