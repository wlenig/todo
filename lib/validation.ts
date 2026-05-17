import type { TodoDraft } from "@/lib/types";

export function validateTodoDraft(input: {
    title?: string | null,
    description?: string | null,
}): TodoDraft | null {
    const title = (input.title ?? "").trim();
    if (!title) return null;
    const description = input.description?.trim() || null;
    return { title, description };
}

export function parseTodoDraft(input: {
    title?: string | null,
    description?: string | null,
}): TodoDraft {
    const draft = validateTodoDraft(input);
    if (!draft) throw new Error("Invalid todo");
    return draft;
}
