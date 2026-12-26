import { perfumes } from "./perfumes";
import { bodySprays } from "./body-sprays";
import { bodyMists } from "./body-mists";
import { bodyOils } from "./body-oils";

export * from "./types";

export const products = [...perfumes, ...bodySprays, ...bodyMists, ...bodyOils];