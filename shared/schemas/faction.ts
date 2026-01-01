import z from "zod";

export const factionSchema = z.object({
    oldId: z.coerce.number().int().nullable(),
    id: z.int().nonnegative(),
    name: z.string().min(1).max(32),
});

export type factionType = z.infer<typeof factionSchema>;