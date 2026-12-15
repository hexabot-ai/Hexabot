/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

export type AuditRequestContext = {
  requestId?: string;
  actorId?: string;
  actorType?: string;
  actorLabel?: string;
  ip?: string;
  userAgent?: string;
  method?: string;
  path?: string;
};

export type AuditClsStore = {
  audit?: AuditRequestContext;
};
