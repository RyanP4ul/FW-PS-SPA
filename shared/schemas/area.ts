import z from "zod";

export const areaSchema = z.object({
    oldId: z.coerce.number().int().nullable(),
    id: z.int().nonnegative(),
    name: z.string().min(1).max(32),
    alternative: z.string().min(1).max(32),
    file: z.string().min(1).max(128),
    max_players: z.number().int().nonnegative().default(6),
    req_level: z.number().int().nonnegative().default(1),
    is_public: z.boolean().default(true),
    is_party_only: z.boolean().default(false),
    is_upgrade_only: z.boolean().default(false),
    is_staff_only: z.boolean().default(false),
    is_pvp: z.boolean().default(false),
    is_builder_enabled: z.boolean().default(false),
    is_floor: z.boolean().default(false),
    is_dungeon: z.boolean().default(false),
    damage_multiplier: z.string().regex(/^\d+(\.\d{1,2})?$/).default("1.00"),
    health_multiplier: z.string().regex(/^\d+(\.\d{1,2})?$/).default("1.00"),
    is_converted: z.boolean().default(false),
    created_at: z.coerce.date().default(new Date()),
    updated_at: z.coerce.date().default(new Date()),
});

export type areaType = z.infer<typeof areaSchema>;