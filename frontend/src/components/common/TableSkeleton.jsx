import { memo } from "react";
import { Skeleton, Table, TableBody, TableCell, TableRow } from "@mui/material";

const TableSkeleton = memo(function TableSkeleton({
  columns = 4,
  rows = 4,
}) {
  return (
    <Table aria-label="Loading table" aria-busy="true">
      <TableBody>
        {Array.from({ length: rows }, (_, rowIndex) => (
          <TableRow key={rowIndex}>
            {Array.from({ length: columns }, (_, columnIndex) => (
              <TableCell key={columnIndex}>
                <Skeleton animation="wave" height={20} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
});

export default TableSkeleton;
