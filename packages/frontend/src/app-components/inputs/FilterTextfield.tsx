/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

import {
  IconButton,
  InputAdornment,
  TextField,
  TextFieldProps,
} from "@mui/material";
import debounce from "@mui/utils/debounce";
import { X as ClearIcon, Search as SearchIcon } from "lucide-react";
import { FC, useCallback, useEffect, useMemo, useRef } from "react";

import { useTranslate } from "@/hooks/useTranslate";

import { Adornment } from "./Adornment";

export interface FilterTextFieldProps
  extends Omit<Partial<TextFieldProps>, "value" | "onChange"> {
  onChange: (value: string) => void;
  delay?: number;
  clearable?: boolean;
  defaultValue?: string;
  autoFocus?: boolean;
}

export const FilterTextfield: FC<FilterTextFieldProps> = ({
  onChange: onSearch,
  defaultValue = "",
  delay = 500,
  clearable = true,
  ...props
}) => {
  const { t } = useTranslate();
  const ref = useRef<HTMLInputElement>(null);
  const isTyping = useRef(false);
  const toggleTyping = useMemo(
    () =>
      debounce((value: boolean) => {
        isTyping.current = value;
      }, delay * 2),
    [delay],
  );
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        onSearch?.(value);
        toggleTyping(false);
      }, delay),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onSearch, delay],
  );
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;

      toggleTyping(true);
      debouncedSearch(value);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [debouncedSearch],
  );
  const handleClear = useCallback(() => {
    debouncedSearch("");
  }, [debouncedSearch]);

  useEffect(() => {
    // Avoid infinite loop cycle (input => URL update => default value)
    if (defaultValue !== ref.current?.value && !isTyping.current) {
      ref.current && (ref.current.value = defaultValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValue]);

  return (
    <TextField
      inputRef={ref}
      label={t("input.search")}
      slotProps={{
        input: {
          startAdornment: <Adornment Icon={SearchIcon} />,
          endAdornment: defaultValue && clearable && (
            <InputAdornment position="end" onClick={handleClear}>
              <IconButton>
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
      placeholder={t("placeholder.keywords")}
      {...props}
      defaultValue={defaultValue}
      onChange={handleChange}
    />
  );
};
