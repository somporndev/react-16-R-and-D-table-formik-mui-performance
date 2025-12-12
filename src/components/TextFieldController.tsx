import React from 'react';
import { useField, useFormikContext, type FormikContextType } from 'formik';
import { TextField } from '@material-ui/core';

interface ControllerProps {
  name: string;
  label: string;
  type?: 'text' | 'number' | 'select';
  options?: { value: string | number; label: string }[]; // สำหรับ select
  formik?: FormikContextType<any>;
}

export const TextFieldController: React.FC<ControllerProps> = React.memo(
  ({ name, label, type = 'text', formik }) => {
    console.log('Render TextFieldController:', name);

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
    );
  },
);
