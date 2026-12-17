import type { ReactNode } from 'react';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';

interface AuthCardProps {
  title: string;
  description: string;
  children: ReactNode;
  /** Linha de apoio abaixo do formulário, como o link para a outra tela. */
  footer?: ReactNode;
}

/** Cartão das telas de login: título, explicação, formulário e rodapé. */
export const AuthCard = ({
  title,
  description,
  children,
  footer,
}: AuthCardProps) => (
  <Card className="w-full gap-6 py-7">
    <CardHeader className="gap-1.5 px-7 text-center">
      <h1 className="text-xl leading-tight font-semibold">{title}</h1>
      <CardDescription className="text-balance">{description}</CardDescription>
    </CardHeader>
    <CardContent className="px-7">{children}</CardContent>
    {footer && (
      <CardFooter className="text-muted-foreground justify-center gap-1 px-7 text-sm">
        {footer}
      </CardFooter>
    )}
  </Card>
);
