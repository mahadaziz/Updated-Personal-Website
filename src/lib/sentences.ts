/**
 * Splits a paragraph into sentences so long descriptions can be laid out for skimming.
 *
 * The descriptions in src/data stay as single strings, which is the easiest thing to write and
 * edit. A sentence ends at ". ", "! " or "? " followed by a capital, digit or opening bracket, so
 * "Next.js", "3.2 3B", "Fly.io" and "(request.bin)" are left alone.
 */
export const splitSentences = (text: string): string[] =>
    text
        .trim()
        .split(/(?<=[.!?])\s+(?=[A-Z0-9([“"])/u)
        .map((sentence) => sentence.trim())
        .filter(Boolean)
