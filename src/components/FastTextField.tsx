import React from 'react'
import { FastField } from 'formik'
import type { FieldProps } from 'formik'
import { TextField } from '@material-ui/core'

interface Props {
  name: string
  label: string
  type?: 'text' | 'number' | 'select'
}

const FastTextField: React.FC<Props> = ({ name, label, type = 'text' }) => {
  return (
    <FastField name={name}>
      {({ field, meta }: FieldProps) => {
        if (typeof window !== 'undefined') {
          // eslint-disable-next-line no-console
          console.log('Render FastTextField:', name)
        }
        const errorText = meta.touched && meta.error ? meta.error : ''
        return (
          <TextField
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
      }}
    </FastField>
  )
}

export default React.memo(FastTextField)
