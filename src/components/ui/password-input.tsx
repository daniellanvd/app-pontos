'use client';

import { useState, type ComponentProps } from 'react';
import { Eye, EyeOff } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

/** Campo de senha com o botão de mostrar e esconder o que foi digitado. */
export const PasswordInput = ({
  className,
  ...props
}: Omit<ComponentProps<typeof Input>, 'type'>) => {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;

  return (
    <div className="relative">
      <Input
        type={isVisible ? 'text' : 'password'}
        className={cn('pr-10', className)}
        {...props}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="text-muted-foreground absolute top-1/2 right-1 size-7 -translate-y-1/2"
        aria-label={isVisible ? 'Esconder senha' : 'Mostrar senha'}
        aria-pressed={isVisible}
        onClick={() => {
          setIsVisible((current) => !current);
        }}
      >
        <Icon aria-hidden />
      </Button>
    </div>
  );
};
