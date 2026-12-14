/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Column, ColumnOptions, ColumnType } from 'typeorm';

import { config } from '@/config';

type JsonColumnOptions = Omit<ColumnOptions, 'type'>;

const dbTypeToJsonColumn: Record<string, ColumnType> = {
  sqlite: 'simple-json',
  'better-sqlite3': 'simple-json',
  postgres: 'json',
  mysql: 'json',
  mariadb: 'json',
};

export const JsonColumn = (
  options: JsonColumnOptions = {},
): PropertyDecorator => {
  const dbType = config.database.type;
  const columnType = dbTypeToJsonColumn[dbType] ?? 'json';

  return Column({
    ...options,
    type: columnType,
  });
};
