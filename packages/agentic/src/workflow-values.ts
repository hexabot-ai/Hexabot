/*
 * Hexabot — Fair Core License (FCL-1.0-ALv2)
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import type { Expression } from 'jsonata';
import jsonata from 'jsonata';

import type { JsonValue, Settings } from './dsl.types';
import { isRecord } from './utils/clone';
import type {
  CompiledMapping,
  CompiledValue,
  EvaluationScope,
  JsonataFunctionRegistry,
} from './workflow-types';

export type {
  JsonataFunctionConfig,
  JsonataFunctionImplementation,
  JsonataFunctionRegistry,
} from './workflow-types';

export type CompileValueOptions = {
  jsonataFunctions?: JsonataFunctionRegistry;
};

/** Strings starting with `=` are JSONata expressions; anything else is a literal. */
export const isExpressionString = (value: unknown): value is string =>
  typeof value === 'string' && value.startsWith('=');

/**
 * Evaluate the expressions written inside a literal of the workflow definition.
 * Never call it on what an expression returned: see {@link copyResult}.
 */
const resolveNestedExpressions = async (
  value: unknown,
  scope: EvaluationScope,
  jsonataFunctions?: JsonataFunctionRegistry,
  seen: WeakSet<object> = new WeakSet(),
): Promise<unknown> => {
  if (isExpressionString(value)) {
    return evaluateValue(compileValue(value, { jsonataFunctions }), scope);
  }

  if (Array.isArray(value)) {
    if (seen.has(value)) {
      return value;
    }
    seen.add(value);

    return Promise.all(
      value.map((entry) =>
        resolveNestedExpressions(entry, scope, jsonataFunctions, seen),
      ),
    );
  }

  if (isRecord(value)) {
    if (seen.has(value)) {
      return value;
    }
    seen.add(value);

    const entries = await Promise.all(
      Object.entries(value).map(async ([key, entry]) => [
        key,
        await resolveNestedExpressions(entry, scope, jsonataFunctions, seen),
      ]),
    );

    return Object.fromEntries(entries);
  }

  return value;
};
/**
 * Copy what an expression returned into plain arrays and objects, so that an
 * action changing its inputs does not change the state of the run.
 *
 * A result is data, such as the text a visitor sent. A string in it that
 * starts with `=` stays text: evaluating it would let whoever wrote that text
 * run expressions on the server.
 */
const copyResult = (
  value: unknown,
  seen: WeakSet<object> = new WeakSet(),
): unknown => {
  const isArray = Array.isArray(value);

  if ((!isArray && !isRecord(value)) || seen.has(value)) {
    return value;
  }
  seen.add(value);

  return isArray
    ? value.map((entry) => copyResult(entry, seen))
    : Object.fromEntries(
        Object.entries(value).map(([key, entry]) => [
          key,
          copyResult(entry, seen),
        ]),
      );
};
const registerJsonataFunctions = (
  expression: Expression,
  registry?: JsonataFunctionRegistry,
) => {
  if (!registry) {
    return;
  }

  for (const [name, config] of Object.entries(registry)) {
    if (typeof config === 'function') {
      expression.registerFunction(name, config);
      continue;
    }

    if (config && typeof config.implementation === 'function') {
      expression.registerFunction(
        name,
        config.implementation,
        config.signature,
      );
      continue;
    }

    throw new Error(`Invalid JSONata function config for "${name}"`);
  }
};

/**
 * Prepares a workflow value for evaluation.
 * Strings prefixed with `=` are treated as JSONata expressions; everything else is a literal.
 */
export const compileValue = (
  value: unknown,
  options?: CompileValueOptions,
): CompiledValue => {
  const jsonataFunctions = options?.jsonataFunctions;

  if (isExpressionString(value)) {
    const expression = jsonata(value.slice(1));
    registerJsonataFunctions(expression, jsonataFunctions);

    return { kind: 'expression', source: value, expression, jsonataFunctions };
  }

  return { kind: 'literal', value, jsonataFunctions };
};

/**
 * Evaluate a compiled value against the current workflow scope.
 * Expressions are executed via JSONata with the scope exposed as variables; `context`
 * represents the workflow context state, not the context instance itself.
 */
export const evaluateValue = async (
  compiled: CompiledValue,
  scope: EvaluationScope,
): Promise<unknown> => {
  if (compiled.kind === 'literal') {
    return compiled.value;
  }

  return compiled.expression.evaluate(
    {},
    {
      input: scope.input,
      context: scope.context,
      output: scope.output,
      iteration: scope.iteration,
      accumulator: scope.accumulator,
      result: scope.result,
    },
  );
};

/**
 * Evaluate all entries of a compiled mapping, returning a plain object.
 * Missing mappings resolve to an empty object.
 *
 * Expressions are read from the definition only, and evaluated once: what they
 * return is never evaluated in turn.
 */
export const evaluateMapping = async (
  mapping: CompiledMapping | undefined,
  scope: EvaluationScope,
): Promise<Record<string, unknown>> => {
  if (!mapping) {
    return {};
  }

  const entries = await Promise.all(
    Object.entries(mapping).map(async ([key, compiled]) => [
      key,
      compiled.kind === 'literal'
        ? await resolveNestedExpressions(
            compiled.value,
            scope,
            compiled.jsonataFunctions,
          )
        : copyResult(await evaluateValue(compiled, scope)),
    ]),
  );
  const result: Record<string, unknown> = Object.fromEntries(entries);

  return result;
};

/**
 * Deep-merge workflow settings, preferring non-undefined overrides.
 * Nested objects are merged recursively to preserve defaults.
 */
export const mergeSettings = (
  base?: Partial<Settings>,
  override?: Partial<Settings>,
): Partial<Settings> => {
  const merged: Partial<Settings> = { ...(base ?? {}) };

  if (!override) {
    return merged;
  }

  for (const key of Object.keys(override)) {
    const value = override[key];
    const previous = merged[key];

    if (isRecord(previous) && isRecord(value)) {
      merged[key] = mergeSettings(
        previous as Partial<Settings>,
        value as Partial<Settings>,
      ) as JsonValue;
    } else if (value !== undefined) {
      merged[key] = value;
    }
  }

  return merged;
};
