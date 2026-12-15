/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Button, MenuItem, TextField, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import { Check, Key, Languages, Mail } from "lucide-react";
import { FC, useEffect, useMemo } from "react";
import { Controller, RegisterOptions, useForm } from "react-hook-form";

import { ContentContainer, ContentItem } from "@/app-components/dialogs";
import { Adornment } from "@/app-components/inputs/Adornment";
import AvatarInput from "@/app-components/inputs/AvatarInput";
import { PasswordInput } from "@/app-components/inputs/PasswordInput";
import { PasswordStrengthInput } from "@/app-components/inputs/PasswordStrengthInput";
import { useApiClientMutation } from "@/hooks/useApiClient";
import { useToast } from "@/hooks/useToast";
import { useTranslate } from "@/hooks/useTranslate";
import { useValidationRules } from "@/hooks/useValidationRules";
import { User, IProfileAttributes } from "@/types/user.types";
import { MIME_TYPES } from "@/utils/attachment";

type ProfileFormProps = { compact?: boolean; user: User };

export const ProfileForm: FC<ProfileFormProps> = ({
  compact = false,
  user,
}) => {
  const { t } = useTranslate();
  const { toast } = useToast();
  const avatarSize = compact ? 160 : 256;
  const { mutate: updateProfile, isPending } = useApiClientMutation(
    "updateProfile",
    {
      onError: () => {
        toast.error(t("message.internal_server_error"));
      },
      onSuccess: () => {
        toast.success(t("message.account_update_success"));
      },
    },
  );
  const defaultValues = useMemo(
    () => ({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      language: user.language,
    }),
    [user],
  );
  const {
    handleSubmit,
    control,
    formState: { errors },
    register,
    setValue,
    reset,
  } = useForm<IProfileAttributes>({
    defaultValues,
  });
  const rules = useValidationRules();
  const validationRules = {
    ...rules,
    email: {
      ...rules.email,
      required: t("message.email_is_required"),
    },
    password: {
      ...rules.password,
      deps: ["password2"],
    } satisfies RegisterOptions<IProfileAttributes, "password">,
    password2: {
      validate: (value, { password }) =>
        value === password || t("message.password_match"),
    } satisfies RegisterOptions<IProfileAttributes, "password2">,
  };
  const onSubmitForm = ({
    password,
    password2: _password2,
    ...rest
  }: IProfileAttributes) => {
    updateProfile([
      user.id,
      {
        ...rest,
        password: password || undefined,
      },
    ]);
  };

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues]);

  return (
    <form onSubmit={handleSubmit(onSubmitForm)}>
      <Grid
        container
        gap={compact ? 3 : 8}
        alignContent="center"
        justifyContent="center"
      >
        <Grid
          size={compact ? 12 : 4}
          sx={{
            alignItems: compact ? "center" : "stretch",
            display: "flex",
            flexDirection: "column",
            maxWidth: "100%",
            width: compact ? "100%" : avatarSize,
          }}
        >
          <Controller
            name="avatar"
            control={control}
            render={({ field }) => (
              <>
                <AvatarInput
                  label={t("label.avatar")}
                  accept={MIME_TYPES["images"].join(",")}
                  size={avatarSize}
                  {...field}
                  onChange={(file) => setValue("avatar", file)}
                />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    fontSize: "0.8rem",
                    fontStyle: "italic",
                    maxWidth: avatarSize,
                    mt: 2,
                    textAlign: compact ? "center" : "left",
                  }}
                >
                  {t("message.avatar_update")}
                </Typography>
              </>
            )}
          />
        </Grid>
        <Grid
          container
          flexDirection="column"
          size={compact ? 12 : 6}
          gap={2}
          sx={{ minWidth: 0 }}
        >
          <ContentContainer>
            <ContentItem>
              <TextField
                label={t("label.user_first_name")}
                {...register("firstName", validationRules.first_name)}
                autoFocus
                error={!!errors.firstName}
                helperText={errors.firstName ? errors.firstName.message : null}
              />
            </ContentItem>
            <ContentItem>
              <TextField
                label={t("label.last_name")}
                {...register("lastName", validationRules.last_name)}
                error={!!errors.lastName}
                helperText={errors.lastName ? errors.lastName.message : null}
              />
            </ContentItem>
            <ContentItem>
              <Controller
                name="language"
                control={control}
                render={({ field }) => (
                  <TextField
                    label={t("label.language")}
                    error={!!errors.language}
                    helperText={
                      errors.language ? errors.language.message : null
                    }
                    select
                    slotProps={{
                      input: {
                        startAdornment: <Adornment Icon={Languages} />,
                      },
                    }}
                    {...field}
                  >
                    <MenuItem value="fr">Français</MenuItem>
                    <MenuItem value="en">English</MenuItem>
                  </TextField>
                )}
              />
            </ContentItem>
            <ContentItem>
              <TextField
                label={t("label.email")}
                {...register("email", validationRules.email)}
                required
                error={!!errors.email}
                helperText={errors.email ? errors.email.message : null}
                slotProps={{
                  input: {
                    startAdornment: <Adornment Icon={Mail} />,
                  },
                }}
              />
            </ContentItem>
            <ContentItem>
              <PasswordStrengthInput
                label={t("label.password")}
                {...register("password", validationRules.password)}
                required
                error={!!errors.password}
                helperText={errors.password ? errors.password.message : null}
                slotProps={{
                  input: {
                    startAdornment: <Adornment Icon={Key} />,
                  },
                }}
              />
            </ContentItem>
            <ContentItem>
              <PasswordInput
                label={t("placeholder.password2")}
                {...register("password2", validationRules.password2)}
                required
                error={!!errors.password2}
                helperText={errors.password2 ? errors.password2.message : null}
                slotProps={{
                  input: {
                    startAdornment: <Adornment Icon={Key} />,
                  },
                }}
              />
            </ContentItem>
          </ContentContainer>
          <Grid container justifyContent="end">
            <Button
              variant="contained"
              type="submit"
              startIcon={<Check />}
              onClick={handleSubmit(onSubmitForm)}
              disabled={isPending}
            >
              {t("button.save")}
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </form>
  );
};
