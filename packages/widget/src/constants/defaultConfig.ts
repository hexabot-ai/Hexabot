/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Config } from "../types/config.types";

export const DEFAULT_CONFIG: Config = {
  apiUrl: "http://localhost:3000/api",
  channel: "console",
  sourceId: "",
  language: "en",
  transport: "ws",
  maxUploadSize: 20 * 1024 * 1024, // 20 MB in bytes
  theme: {
    mode: "system",
  },
};
