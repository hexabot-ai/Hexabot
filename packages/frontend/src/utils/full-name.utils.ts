/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

type NameableEntity = {
  firstName: string;
  lastName: string;
  fullName?: string;
};

export const applyFullNameDerivedFields = <T extends NameableEntity>(
  entity: T,
): T & { fullName: string } => {
  return {
    ...entity,
    fullName: `${entity.firstName} ${entity.lastName}`,
  };
};
