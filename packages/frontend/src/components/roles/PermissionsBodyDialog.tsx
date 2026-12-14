/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { GenericFormDialog } from "@/app-components/dialogs";
import { ComponentFormDialogProps } from "@/types/common/dialogs.types";

import { PermissionsBody } from "./PermissionsBody";

export const PermissionBodyDialog = (
  props: ComponentFormDialogProps<typeof PermissionsBody>,
) => (
  <GenericFormDialog
    Form={PermissionsBody}
    editText="title.manage_permissions"
    {...props}
  />
);
