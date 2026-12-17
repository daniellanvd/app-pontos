'use client';

import { Checkbox } from '@/components/ui/checkbox';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field';
import { permissionGroups, type Permission } from '@/lib/access';

interface RolePermissionsFieldProps {
  value: Permission[];
  onChange: (value: Permission[]) => void;
  /** Permissões de quem está editando. As outras ficam travadas. */
  own: Permission[];
}

/** Caixas de marcar com tudo o que um papel pode fazer, separadas por assunto. */
export const RolePermissionsField = ({
  value,
  onChange,
  own,
}: RolePermissionsFieldProps) => {
  const toggle = (permission: Permission, checked: boolean) => {
    onChange(
      checked
        ? [...value, permission]
        : value.filter((entry) => entry !== permission),
    );
  };

  return (
    <div className="grid gap-5">
      {permissionGroups.map((group) => (
        <FieldSet key={group.title} className="gap-3">
          <FieldLegend variant="label">{group.title}</FieldLegend>
          {group.permissions.map(({ id, label, description }) => (
            <Field key={id} orientation="horizontal">
              <Checkbox
                id={`permission-${id}`}
                checked={value.includes(id)}
                disabled={!own.includes(id)}
                onCheckedChange={(checked) => {
                  toggle(id, checked === true);
                }}
              />
              <FieldContent>
                <FieldLabel
                  htmlFor={`permission-${id}`}
                  className="font-normal"
                >
                  {label}
                </FieldLabel>
                <FieldDescription>{description}</FieldDescription>
              </FieldContent>
            </Field>
          ))}
        </FieldSet>
      ))}
    </div>
  );
};
