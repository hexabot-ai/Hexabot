/*
 * Hexabot — MIT License
 * Copyright (c) 2025 Hexastack.
 * Full terms: see LICENSE.md.
 */

// This Custmization is taken from the MUI Documentation, to be able to match the functionality of the old UI
// https://mui.com/x/react-data-grid/components/#pagination

import {
  Pagination as MuiPagination,
  TablePaginationProps,
} from "@mui/material";
import {
  DataGridProps,
  gridPageCountSelector,
  GridPagination,
  useGridApiContext,
  useGridSelector,
} from "@mui/x-data-grid";

function Pagination({
  page,
  onPageChange,
  className,
}: Pick<TablePaginationProps, "page" | "onPageChange" | "className">) {
  const apiRef = useGridApiContext();
  const pageCount = useGridSelector(apiRef, gridPageCountSelector);

  return (
    <MuiPagination
      className={className}
      count={pageCount}
      showFirstButton
      showLastButton
      shape="rounded"
      page={page + 1}
      siblingCount={2}
      onChange={(event, newPage) => {
        onPageChange(event as any, newPage - 1);
      }}
    />
  );
}

function StyledPagination(props: any) {
  return (
    <GridPagination align="left" ActionsComponent={Pagination} {...props} />
  );
}

export const styledPaginationSlots: DataGridProps["slots"] = {
  pagination: StyledPagination,
};
