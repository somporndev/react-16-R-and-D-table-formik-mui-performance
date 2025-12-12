import React from 'react'
import { useField } from 'formik'
import { TextField } from '@material-ui/core'

interface Props {
  name: string
  label: string
  type?: 'text' | 'number' | 'select'
}

const TextFieldNew = React.memo(TextField)
const FieldTextField: React.FC<Props> = ({ name, label, type = 'text' }) => {
  const [field, meta] = useField(name)

  if (typeof window !== 'undefined') {
    // eslint-disable-next-line no-console
    // console.log('Render FieldTextField dd:', name)
  }

  const errorText = meta.touched && meta.error ? meta.error : ''
  return (
    <TextFieldNew
      name={field.name}
      value={field.value ?? ''}
      onChange={field.onChange}
      onBlur={field.onBlur}
      label={label}
      type={type}
      variant="outlined"
      error={!!errorText}
      helperText={errorText}
    />
  )
}

export default React.memo(FieldTextField)
