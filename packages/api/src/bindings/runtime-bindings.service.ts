/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { Injectable } from '@nestjs/common';
import { I18nContext } from 'nestjs-i18n';

import {
  RegisterRuntimeBindingKindParams,
  RuntimeBindingKindDescriptor,
  RuntimeBindingKindSchemas,
} from '@/bindings/runtime-bindings';
import { I18nService } from '@/i18n/services/i18n.service';
import { toDraft07JsonSchema } from '@/utils/helpers/zod';

@Injectable()
export class RuntimeBindingsService {
  private static readonly registry = new Map<
    string,
    RuntimeBindingKindDescriptor
  >();

  constructor(private readonly i18nService: I18nService) {}

  register({
    kind,
    schema,
    multiple,
    color,
    icon,
    supportedBindings,
    actionPolicy,
  }: RegisterRuntimeBindingKindParams): void {
    if (RuntimeBindingsService.registry.has(kind)) {
      throw new Error(
        `Runtime binding kind "${kind}" is already registered and cannot be registered again.`,
      );
    }

    RuntimeBindingsService.registry.set(kind, {
      schema,
      multiple,
      color,
      icon,
      supportedBindings,
      actionPolicy,
    });
  }

  get(kind: string): RuntimeBindingKindDescriptor {
    const bindingKind = RuntimeBindingsService.registry.get(kind);

    if (!bindingKind) {
      throw new Error(`Unable to find runtime binding kind "${kind}"`);
    }

    return bindingKind;
  }

  getAll(): RuntimeBindingKindDescriptor[] {
    return Array.from(RuntimeBindingsService.registry.values());
  }

  getRegistry(): RuntimeBindingKindSchemas {
    return RuntimeBindingsService.getRegistry();
  }

  static getRegistry(): RuntimeBindingKindSchemas {
    return Object.fromEntries(
      RuntimeBindingsService.registry.entries(),
    ) as RuntimeBindingKindSchemas;
  }

  static getRegistryOrThrow(context: string): RuntimeBindingKindSchemas {
    if (RuntimeBindingsService.registry.size > 0) {
      return RuntimeBindingsService.getRegistry();
    }

    throw new Error(
      `Runtime binding kinds registry is empty while resolving ${context}. Binding kinds are discovered through dynamic providers. Ensure resolveDynamicProviders() runs before bootstrapping NestJS and that BindingsModule is loaded.`,
    );
  }

  reset(): void {
    RuntimeBindingsService.registry.clear();
  }

  getAllSchemaDefinitions() {
    const kinds = RuntimeBindingsService.getRegistryOrThrow(
      'workflow runtime binding schema definitions',
    );
    const lang = I18nContext.current()?.lang;

    return Object.fromEntries(
      Object.entries(kinds).map(([bindingKind, bindingDefinition]) => [
        bindingKind,
        {
          schema: toDraft07JsonSchema(
            bindingDefinition.schema,
            this.i18nService.getJsonSchemaLocalizationOptions(
              bindingKind,
              lang,
            ),
          ),
          multiple: bindingDefinition.multiple,
          color: bindingDefinition.color,
          icon: bindingDefinition.icon,
          supportedBindings: bindingDefinition.supportedBindings ?? [],
          actionPolicy: bindingDefinition.actionPolicy ?? 'optional',
        },
      ]),
    );
  }
}
