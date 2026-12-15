/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import type { Permission, Role } from "@hexabot-ai/types";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Divider,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import { ChevronUp, Plus, Trash2 } from "lucide-react";
import { FC, Fragment, useEffect, useState } from "react";

import { IconButton } from "@/app-components/buttons/IconButton";
import { useCreate } from "@/hooks/crud/useCreate";
import { useDelete } from "@/hooks/crud/useDelete";
import { useFind } from "@/hooks/crud/useFind";
import { useGetFromCache } from "@/hooks/crud/useGet";
import { useToast } from "@/hooks/useToast";
import { useTranslate } from "@/hooks/useTranslate";
import { EntityType, Format } from "@/services/types";
import type { EntityAttributes } from "@/types/base.types";
import { ComponentFormProps } from "@/types/common/dialogs.types";

type PermissionAttributes = EntityAttributes<EntityType.PERMISSION>;

type PermissionDraft = Omit<PermissionAttributes, "action" | "relation"> & {
  action: PermissionAttributes["action"] | "";
  relation: PermissionAttributes["relation"] | "";
};

const DEFAULT_PAYLOAD: PermissionDraft = {
  action: "",
  model: "",
  relation: "",
  role: "",
};
const AccordionModelHead = () => (
  <Grid
    container
    direction="row"
    minHeight="3rem"
    alignContent="center"
    bgcolor="#0001"
  >
    <Grid size="auto" width="6rem" m="0.2rem" />
    <Grid size="grow" textAlign="left">
      <Typography fontWeight={700} fontSize="body2.fontSize">
        Action
      </Typography>
    </Grid>
    <Grid size="grow" textAlign="left">
      <Typography fontWeight={700} fontSize="body2.fontSize">
        Relation
      </Typography>
    </Grid>
  </Grid>
);

export const PermissionsBody: FC<ComponentFormProps<Role>> = ({
  data: { defaultValues: role },
  Wrapper = Fragment,
  WrapperProps,
  ...rest
}) => {
  const { t } = useTranslate();
  const { toast } = useToast();
  const { data: models, refetch: modelRefetch } = useFind(
    { entity: EntityType.MODEL, format: Format.FULL },
    {
      hasCount: false,
    },
  );
  const getPermissionFromCache = useGetFromCache(EntityType.PERMISSION);
  const options = {
    onError: (error: Error) => {
      toast.error(error);
    },
    onSuccess: () => {
      modelRefetch();
      toast.success(t("message.success_save"));
    },
  };
  const { mutate: createPermission } = useCreate(EntityType.PERMISSION, {
    ...options,
    onError: (error: Error & { statusCode?: number }) => {
      rest.onError?.();
      if (error.statusCode === 409) {
        toast.error(t("message.permission_already_exists"));
      } else {
        toast.error(error);
      }
    },
  });
  const { mutate: deletePermission } = useDelete(
    EntityType.PERMISSION,
    options,
  );
  const [expanded, setExpanded] = useState<string | undefined>();
  const [payload, setPayload] = useState<PermissionDraft>(DEFAULT_PAYLOAD);
  const reset = () => setPayload(DEFAULT_PAYLOAD);
  const handleChange = (panel: string) => () => {
    setExpanded(panel === expanded ? "" : panel);
    setPayload(DEFAULT_PAYLOAD);
  };

  useEffect(() => {
    if (typeof expanded !== "string" && models?.[0]?.id) {
      setExpanded(models[0].id);
    }
  }, [models]);

  return (
    <Wrapper onSubmit={() => {}} {...WrapperProps}>
      <Typography fontWeight={700} sx={{ marginBottom: 2 }}>
        {role?.name}
      </Typography>
      {models?.map((model) => (
        <Accordion
          key={model.id}
          expanded={expanded === model.id}
          onChange={handleChange(model.id)}
          sx={{
            marginTop: 1,
            boxShadow: "none",
            "&:before": {
              display: "none",
            },
          }}
        >
          <AccordionSummary
            expandIcon={<ChevronUp size={18} />}
            sx={{
              backgroundColor: "background.default",
              borderRadius: 1,
              fontFamily: "inherit",
              "&.Mui-expanded .MuiAccordionSummary-expandIconWrapper": {
                transform: "rotate(180deg)",
              },
            }}
          >
            <Typography>{model.name}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ p: 0, m: 0 }}>
            <Paper
              sx={{
                m: 2,
                border: "1px solid #0002",
              }}
            >
              <AccordionModelHead />
              {((model as { permissions?: string[] }).permissions ?? [])
                .map((p) => getPermissionFromCache(p))
                ?.filter(
                  (permission) => permission && permission.role === role?.id,
                )
                .map((p) => p as Permission)
                .map(({ id, action, relation }, index) => {
                  return (
                    <>
                      {index > 0 && <Divider />}
                      <Grid
                        container
                        key={id}
                        sx={{
                          borderRadius: 0.8,
                          padding: 1,
                          "&:hover": {
                            backgroundColor: "background.default",
                          },
                        }}
                        alignItems="center"
                      >
                        <Grid size="auto" width="6rem">
                          <IconButton onClick={() => deletePermission(id)}>
                            <Trash2 size={16} />
                          </IconButton>
                        </Grid>
                        <Grid size="grow">
                          <Typography>{action}</Typography>
                        </Grid>
                        <Grid size="grow">
                          <Typography sx={{ ml: "0.2rem" }}>
                            {relation}
                          </Typography>
                        </Grid>
                      </Grid>
                    </>
                  );
                })}
              <Grid
                container
                minHeight="2.5rem"
                padding="1rem 0"
                borderTop="1px solid #0002"
              >
                <Grid
                  size="auto"
                  width="6rem"
                  alignContent="center"
                  pl="0.6rem"
                >
                  <IconButton
                    size="small"
                    color="primary"
                    variant="contained"
                    onClick={() => {
                      if (role?.id && payload.action && payload.relation)
                        createPermission({
                          ...payload,
                          role: role.id,
                          model: model.id,
                        } as PermissionAttributes);
                      reset();
                    }}
                    disabled={!payload.action || !payload.relation}
                  >
                    <Plus size={16} />
                  </IconButton>
                </Grid>
                <Grid size="grow" alignContent="center">
                  <TextField
                    select
                    sx={{ width: "6.875rem" }}
                    label="Action"
                    value={payload.action}
                    onChange={(e) => {
                      if (e.target.value)
                        setPayload((currentPayload) => ({
                          ...currentPayload,
                          action: e.target
                            .value as PermissionAttributes["action"],
                        }));
                    }}
                  >
                    <MenuItem value="create">{t("label.create")}</MenuItem>
                    <MenuItem value="read">{t("label.read")}</MenuItem>
                    <MenuItem value="update">{t("label.update")}</MenuItem>
                    <MenuItem value="delete">{t("label.delete")}</MenuItem>
                  </TextField>
                </Grid>
                <Grid size="grow" alignContent="center">
                  <TextField
                    select
                    sx={{ width: "6.875rem" }}
                    label={t("label.relation")}
                    value={payload.relation}
                    onChange={(e) => {
                      if (e.target.value)
                        setPayload((currentPayload) => ({
                          ...currentPayload,
                          relation: e.target
                            .value as PermissionAttributes["relation"],
                        }));
                    }}
                  >
                    <MenuItem value="role">{t("label.role")}</MenuItem>
                  </TextField>
                </Grid>
              </Grid>
            </Paper>
          </AccordionDetails>
        </Accordion>
      ))}
    </Wrapper>
  );
};
