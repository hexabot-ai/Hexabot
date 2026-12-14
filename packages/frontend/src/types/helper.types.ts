/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { IBaseSchema } from "./base.types";

// @TODO: not all entities extend from IBaseSchema
export interface IHelper extends IBaseSchema {
  name: string;
}
