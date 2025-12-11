import React, { useMemo } from "react"
import { Formik, Form, FieldArray } from "formik"
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@material-ui/core"
import EditableTableRow from "./EditableTableRow"

export interface ColumnConfig {
    label: string
    name: string
    type?: "text" | "number" | "select"
    options?: { value: string | number; label: string }[]
}

export interface RowData {
    [key: string]: any
    children?: RowData[]
}

interface EditableTableProps {
    initialData: RowData[]
    columns: ColumnConfig[]
    subColumns?: ColumnConfig[]
    onSubmit: (values: { rows: RowData[] }) => void
}

export const EditableTable: React.FC<EditableTableProps> = ({
    initialData,
    columns,
    subColumns = [],
    onSubmit
}) => {

    const initialDataNew = useMemo(()=>initialData.map(item=>(({...item ,expanded:false} as RowData))),[initialData])
    
    return (
    <Formik initialValues={{ rows: initialDataNew }}
        enableReinitialize={true}
        onSubmit={onSubmit}>
        {({ values, setFieldValue  }) => (
            <Form>
                <FieldArray name="rows">
                    {() => (
                        <TableContainer component={Paper}>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            {columns.map((col) => (
                                                <TableCell key={col.name}>{col.label}</TableCell>
                                            ))}
                                            {subColumns.length > 0 &&
                                                subColumns.map((col) => <TableCell key={col.name}>{col.label}</TableCell>)}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {values.rows.map((row, i) => (
                                            <EditableTableRow
                                                key={row.id ?? i}
                                                row={row}
                                                rowIndex={i}
                                                columns={columns}
                                                subColumns={subColumns}
                                                setFieldValue={setFieldValue}
                                            />
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </FieldArray>

                    <Button type="submit" variant="contained" color="primary" style={{ marginTop: 16 }}>
                        Save
                    </Button>
                </Form>
            )}
        </Formik>
    )
}


 