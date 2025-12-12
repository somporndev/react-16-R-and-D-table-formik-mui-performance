import React from 'react';
import { TableRow, TableCell } from '@material-ui/core';
import FieldTextField from './FieldTextField';
import FieldSelectField from './FieldSelectField';

import type { FormikContextType } from 'formik';

export interface ColumnConfig {
  label: string;
  name: string;
  type?: 'text' | 'number' | 'select';
  options?: { value: string | number; label: string }[];
}

export interface RowData {
  [key: string]: any;
  id?: string | number;
  expanded?: boolean;
  children?: RowData[];
}

interface RowProps {
  row: RowData;
  rowIndex: number;
  columns: ColumnConfig[];
  subColumns: ColumnConfig[];
  formik?: FormikContextType<any>;
  setFieldValue: (field: string, value: any) => void;
}

const EditableTableRowComponent: React.FC<RowProps> = ({
  row,
  rowIndex,
  columns,
  subColumns,
  formik,
  setFieldValue,
}) => {
  const parentKey = row.id ?? rowIndex;
  console.log('Render EditableTableRow:', parentKey, rowIndex);

  return (
    <>
      <TableRow>
        <TableCell>
          <button
            type="button"
            onClick={() => setFieldValue(`rows[${rowIndex}].expanded`, !row.expanded)}
          >
            {row.expanded ? 'collapse' : 'expand'}
          </button>
        </TableCell>

        {columns.map((col) => (
          <TableCell key={`${parentKey}_${col.name}`}>
            {col.type === 'select' ? (
              <FieldSelectField
                name={`rows[${rowIndex}].${col.name}`}
                label={col.label}
                // options={col.options}
              />
            ) : (
              <FieldTextField
                name={`rows[${rowIndex}].${col.name}`}
                label={col.label}
                type={col.type}
              />
            )}
          </TableCell>
        ))}

        {subColumns.length > 0 &&
          subColumns.map((_, idx) => <TableCell key={`${parentKey}_sub_empty_${idx}`} />)}
      </TableRow>

      {row.expanded &&
        row.children?.map((sub, j) => (
          <TableRow key={`child_${sub.id ?? j}`} style={{ background: '#f5f5f5' }}>
            {columns.map((_, idx) => (
              <TableCell key={`child_${parentKey}_empty_${idx}`} />
            ))}
            {subColumns.map((col) => (
              <TableCell key={`child_${parentKey}_${col.name}`}>
                {col.type === 'select' ? (
                  <FieldSelectField
                    name={`rows[${rowIndex}].children[${j}].${col.name}`}
                    label={col.label}
                    // options={col.options}
                  />
                ) : (
                  <FieldTextField
                    name={`rows[${rowIndex}].children[${j}].${col.name}`}
                    label={col.label}
                    type={col.type}
                  />
                )}
              </TableCell>
            ))}
          </TableRow>
        ))}
    </>
  );
};

const EditableTableRow = React.memo(EditableTableRowComponent, (prev, next) => {
  return (
    prev.row === next.row && prev.columns === next.columns && prev.subColumns === next.subColumns
  );
});

export default EditableTableRow;
