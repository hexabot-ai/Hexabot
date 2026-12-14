/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { BaseOrmEntity } from '@/database/entities/base.entity';

type BaseFixtureEntity = Pick<BaseOrmEntity, 'id' | 'createdAt' | 'updatedAt'>;

//fixtures types
export type TFixtures<T> = Omit<T, keyof BaseFixtureEntity> & {
  createdAt?: BaseFixtureEntity['createdAt'];
};

export type TFixturesDefaultValues<T, S = TFixtures<T>> = Partial<S>;

export type TOptionalPropertyFrom<O extends object, O1 extends object> = Pick<
  O1,
  Exclude<keyof O1, keyof O>
> &
  Pick<O, Exclude<keyof O, keyof O1>>;

export type OptionalProperties<T, K extends keyof T> = Omit<
  T,
  K | keyof BaseFixtureEntity
> &
  Partial<Pick<T, K>>;

export type FixturesTypeBuilder<
  S extends object,
  D extends object,
  DO = TFixturesDefaultValues<D>,
  U = Partial<TFixtures<TOptionalPropertyFrom<D, S>>>,
> = {
  defaultValues: DO & U;
  values: OptionalProperties<S, keyof S & keyof (DO & U)>;
};
