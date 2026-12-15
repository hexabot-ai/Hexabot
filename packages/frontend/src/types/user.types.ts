/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import type {
  User as SharedUser,
  UserStub as SharedUserStub,
} from "@hexabot-ai/types";

export type UserStub = SharedUserStub & {
  fullName?: string;
};

export interface IProfileAttributes extends Partial<UserStub> {
  password?: string;
  password2?: string;
  avatar?: File | null;
}

export type User = SharedUser & {
  fullName?: string;
};
