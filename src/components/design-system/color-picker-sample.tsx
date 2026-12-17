'use client';

import { useState } from 'react';

import { ColorPicker } from '@/components/ui/color-picker';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';

export const ColorPickerSample = () => {
  const [color, setColor] = useState('#0d9488');

  return (
    <Field className="md:col-span-2">
      <FieldLabel htmlFor="ds-cor">Cor da etiqueta</FieldLabel>
      <ColorPicker
        id="ds-cor"
        label="Cor da etiqueta"
        value={color}
        onValueChange={setColor}
      />
      <FieldDescription>
        Abre a área de seleção, com o código da cor embaixo.
      </FieldDescription>
    </Field>
  );
};
