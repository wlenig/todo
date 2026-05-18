import { describe, it, expect } from "vitest";
import { validateTodoDraft, parseTodoDraft } from "./validation";

describe("validateTodoDraft", () => {
    it("returns a draft when title is present", () => {
        expect(validateTodoDraft({ title: "buy milk", description: "2%" })).toEqual({
            title: "buy milk",
            description: "2%",
        });
    });

    it("trims surrounding whitespace from title and description", () => {
        expect(validateTodoDraft({ title: "  buy milk  ", description: "  2%  " })).toEqual({
            title: "buy milk",
            description: "2%",
        });
    });

    it("collapses empty/whitespace description to null", () => {
        expect(validateTodoDraft({ title: "buy milk", description: "   " })).toEqual({
            title: "buy milk",
            description: null,
        });
        expect(validateTodoDraft({ title: "buy milk", description: "" })).toEqual({
            title: "buy milk",
            description: null,
        });
    });

    it("accepts a missing description", () => {
        expect(validateTodoDraft({ title: "buy milk" })).toEqual({
            title: "buy milk",
            description: null,
        });
    });

    it("returns null for empty title", () => {
        expect(validateTodoDraft({ title: "" })).toBeNull();
    });

    it("returns null for whitespace-only title", () => {
        expect(validateTodoDraft({ title: "   " })).toBeNull();
    });

    it("returns null for null/undefined title", () => {
        expect(validateTodoDraft({ title: null })).toBeNull();
        expect(validateTodoDraft({})).toBeNull();
    });
});

describe("parseTodoDraft", () => {
    it("returns the draft on valid input", () => {
        expect(parseTodoDraft({ title: "buy milk", description: null })).toEqual({
            title: "buy milk",
            description: null,
        });
    });

    it("throws on invalid input", () => {
        expect(() => parseTodoDraft({ title: "" })).toThrow("Invalid todo");
        expect(() => parseTodoDraft({ title: "   " })).toThrow("Invalid todo");
    });
});
