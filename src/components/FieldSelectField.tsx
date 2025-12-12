import React from 'react'
import { useField } from 'formik'
import { MenuItem, FormControl, InputLabel, Select } from '@material-ui/core'

interface Props {
  name: string
  label: string
  options?: { value: string | number; label: string }[]
}

const FieldSelectField: React.FC<Props> = ({ name, label, options = [] }) => {
  const [field, meta] = useField(name)

  if (typeof window !== 'undefined') {
    // eslint-disable-next-line no-console
    console.log('Render FieldSelectField:', name)
  }

  const errorText = meta.touched && meta.error ? meta.error : ''

  return (
    <FormControl variant="outlined" error={!!errorText} fullWidth>
      <InputLabel>{label}</InputLabel>
      <Select {...field} label={label}>
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
      {errorText && (
        <p
          style={{
            color: '#f44336',
            margin: '3px 14px 0 14px',
            fontSize: '0.75rem',
          }}
        >
          {errorText}
        </p>
      )}
    </FormControl>
  )
}

export default React.memo(FieldSelectField)
