import { useState } from 'react';

/** State for a form: returns the fields and an `onChange` handler that stores `event.target.value` under `event.target.id`. */
export function useFormFields(initialState) {
  const [fields, setValues] = useState(initialState);
  return [
    fields,
    function (event) {
      const { id, value } = event.target;
      setValues((current) => ({ ...current, [id]: value }));
    },
  ];
}
