/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Action } from "@hexabot-ai/types";
import { TextField } from "@mui/material";
import Grid from "@mui/material/Grid";
import { FC, Fragment, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import { WithEntityButton } from "@/app-components/buttons/entities/WithEntityButton";
import { ContentContainer, ContentItem } from "@/app-components/dialogs";
import AutoCompleteEntityDistinctSelect from "@/app-components/inputs/AutoCompleteEntityDistinctSelect";
import { useUpdate } from "@/hooks/crud/useUpdate";
import { isCountOrCollectionQuery } from "@/hooks/useEntityMutationSubscription";
import { useToast } from "@/hooks/useToast";
import { useTranslate } from "@/hooks/useTranslate";
import { EntityType } from "@/services/types";
import type { EntityAttributes } from "@/types/base.types";
import { ComponentFormProps } from "@/types/common/dialogs.types";
import { Subscriber } from "@/types/subscriber.types";

type SubscriberAttributes = EntityAttributes<EntityType.SUBSCRIBER>;

export const SubscriberForm: FC<ComponentFormProps<Subscriber>> = ({
  data: { defaultValues: subscriber },
  Wrapper = Fragment,
  WrapperProps,
  ...rest
}) => {
  const { t } = useTranslate();
  const { toast } = useToast();
  const { mutate: updateSubscriber } = useUpdate(EntityType.SUBSCRIBER, {
    onError: () => {
      rest.onError?.();
      toast.error(t("message.internal_server_error"));
    },
    onSuccess() {
      rest.onSuccess?.();
      toast.success(t("message.success_save"));
    },
  });
  const {
    reset,
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<SubscriberAttributes>();
  const onSubmitForm = (params: SubscriberAttributes) => {
    if (subscriber?.id)
      updateSubscriber(
        { id: subscriber.id, params },
        {
          onSuccess(_d, _v, _o, context) {
            context.client.refetchQueries({
              predicate: ({ queryKey }) =>
                isCountOrCollectionQuery(queryKey, EntityType.SUBSCRIBER),
            });
          },
        },
      );
  };

  useEffect(() => {
    if (subscriber) {
      reset({ labels: subscriber?.labels });
    }
  }, [subscriber, reset]);

  return (
    <Wrapper onSubmit={handleSubmit(onSubmitForm)} {...WrapperProps}>
      <form onSubmit={handleSubmit(onSubmitForm)}>
        <ContentContainer>
          <ContentItem>
            <TextField
              label={t("label.user")}
              value={subscriber?.fullName}
              disabled
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
            />
          </ContentItem>
          <ContentItem>
            <Grid container gap={2}>
              <Grid size="grow">
                <Controller
                  name="labels"
                  render={({ field }) => {
                    const { onChange, ...rest } = field;

                    return (
                      <WithEntityButton
                        entity={EntityType.LABEL}
                        permissionAction={Action.CREATE}
                        enableEntityAddButton
                      >
                        <AutoCompleteEntityDistinctSelect
                          entity={EntityType.LABEL}
                          subEntity={EntityType.LABEL_GROUP}
                          error={!!errors.labels}
                          helperText={
                            errors.labels ? errors.labels.message : null
                          }
                          onChange={(_e, selected) =>
                            onChange(selected.map(({ id }) => id))
                          }
                          label={t("label.labels")}
                          labelKey="title"
                          sortKey="group"
                          groupKey="name"
                          defaultGroupTitle={t("title.default_group")}
                          {...rest}
                        />
                      </WithEntityButton>
                    );
                  }}
                  control={control}
                />
              </Grid>
            </Grid>
          </ContentItem>
        </ContentContainer>
      </form>
    </Wrapper>
  );
};
