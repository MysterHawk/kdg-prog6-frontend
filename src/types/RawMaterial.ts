export const RawMaterial = {
    GYPSUM: 'GYPSUM',
    IRON_ORE: 'IRON_ORE',
    CEMENT: 'CEMENT',
    PETCOKE: 'PETCOKE',
    SLAG: 'SLAG',
} as const;

export type RawMaterial = typeof RawMaterial[keyof typeof RawMaterial];