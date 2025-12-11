import React, { useEffect, useState } from 'react'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import './App.css'
import { EditableTable, type ColumnConfig, type RowData } from './components/EditableTable'

const initialData: RowData[] = [
  {
    id: 1,
    name: "John",
    age: 30,
    children: [
      { id: 1000, item: "Apple", qty: 2, category: "fruit" },
      { id: 2000, item: "Carrot", qty: 3, category: "vegetable" }
    ]
  },
]

const columns: ColumnConfig[] = [
  { name: "name", label: "Name", type: "text" },
  { name: "age", label: "Age", type: "number" }
]

const subColumns: ColumnConfig[] = [
  { name: "item", label: "Item", type: "text" },
  { name: "qty", label: "Qty", type: "number" },
  {
    name: "category",
    label: "Category",
    type: "select",
    options: [
      { value: "fruit", label: "Fruit" },
      { value: "vegetable", label: "Vegetable" }
    ]
  }
]

function App() {
  const [dataInitial] = useState({ email: "", password: "" })
  const [dataSource, setDataSource] = useState<RowData[]>([])

  useEffect(() => {
    for (let index = 0; index < 100; index++) {
      setDataSource(pre => ([...pre, ...initialData.map(item=>({
          ...item,
          id: ++item.id,
          children: item.children?.map(item=>({
            ...item,
            id: ++item.id
          }))
        }))]))
    }
  }, [])
  console.log('dataSource',dataSource);
  
  const onSubmitFormOut = (values: any) => {
    console.log("Submitted:", values);
  }

  const onSubmitFormTable = (values: any) => {
    console.log("onSubmitFormTable Submitted:", values);
  }
  return (
    <>
      <Formik
        initialValues={dataInitial}
        onSubmit={onSubmitFormOut}
      >
        {() => (
          <Form>
            test
            <label>Email</label>
            <Field name="email" type="email" />
            <ErrorMessage name="email" component="div" />

            <label>Password</label>
            <Field name="password" type="password" />
            <ErrorMessage name="password" component="div" />
          </Form>
        )}
      </Formik>
      <EditableTable
        initialData={dataSource}
        columns={columns}
        subColumns={subColumns}
        onSubmit={onSubmitFormTable}
      />
    </>
  )
}

export default App
