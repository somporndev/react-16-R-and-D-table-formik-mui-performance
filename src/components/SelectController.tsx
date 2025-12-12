import React from 'react';
import { useField, useFormikContext, type FormikContextType } from 'formik';
import { MenuItem, FormControl, InputLabel, Select } from '@material-ui/core';

interface ControllerProps {
  name: string;
  label: string;
  type?: 'text' | 'number' | 'select';
  options?: { value: string | number; label: string }[]; // สำหรับ select
  formik?: FormikContextType<any>;
}

export const SelectController: React.FC<ControllerProps> = React.memo(
  ({ name, label, options = [], formik }) => {
    console.log('Render SelectController:', name);

    const formikCtx = useFormikContext<any>();
    const formikInstance = formik ?? formikCtx;

    let field: { name: string; value: any; onChange: any; onBlur: any };
    let meta: { touched?: boolean; error?: any };

    if (formikInstance && typeof (formikInstance as any).getFieldProps === 'function') {
      const props = (formikInstance as any).getFieldProps(name);
      field = {
        name,
        value: props.value,
        onChange: props.onChange,
        onBlur: props.onBlur,
      };
      meta = (formikInstance as any).getFieldMeta(name);
    } else {
      const tuple = useField(name);
      field = tuple[0];
      meta = tuple[1];
    }
    const errorText = meta.touched && meta.error ? meta.error : '';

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
    );
  },
);
