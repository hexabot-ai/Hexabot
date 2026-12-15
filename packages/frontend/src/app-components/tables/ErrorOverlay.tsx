/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { AlertCircle as ErrorIcon } from "lucide-react";

import { OverlayTemplate } from "./OverlayTemplate";

export const ErrorOverlay = () => (
  <OverlayTemplate
    icon={ErrorIcon}
    color="error"
    i18nKey="message.internal_server_error"
  />
);
