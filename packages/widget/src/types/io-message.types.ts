/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

export interface IOIncomingMessage<T = unknown> {
  statusCode: number;
  body: T;
  headers: Record<string, string>;
}

export interface IOOutgoingMessage<T = unknown> {
  method: "get" | "post" | "put" | "delete" | "patch" | "options" | "head";
  headers: Record<string, string>;
  data: T;
  // params: Record<string, any>;
  url: string;
}
