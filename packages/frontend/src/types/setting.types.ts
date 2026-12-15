/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

export interface ISettingSchemaDefinition {
  schema: Record<string, any>;
  scope: "global" | "extension";
  extensionType?: string;
  extensionName?: string;
}

export type ISettingSchemasMap = Record<string, ISettingSchemaDefinition>;
