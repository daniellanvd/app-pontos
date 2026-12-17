import { CircleAlert, Inbox, Info, Plus } from 'lucide-react';
import { EmptyState } from '@/components/empty-state';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Section } from '@/components/design-system/section';

export const States = () => (
  <>
    <Section
      id="ds-estados"
      title="Avisos e estados"
      description="Toda tela trata quatro situações: carregando, vazia, com erro e com dados."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="grid content-start gap-4">
          <Alert>
            <Info aria-hidden />
            <AlertTitle>Modo demonstração</AlertTitle>
            <AlertDescription>
              Os itens são de exemplo e voltam ao reiniciar.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <CircleAlert aria-hidden />
            <AlertTitle>Não foi possível salvar</AlertTitle>
            <AlertDescription>
              Confira os campos e tente de novo.
            </AlertDescription>
          </Alert>
          <Card>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <div className="flex justify-between text-sm">
                  <span>Progresso</span>
                  <span className="text-muted-foreground tabular-nums">
                    60%
                  </span>
                </div>
                <Progress value={60} aria-label="Progresso de exemplo" />
              </div>
              <div className="grid gap-2" aria-hidden>
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardContent>
            <EmptyState
              icon={Inbox}
              title="Nenhum item por aqui"
              description="Quando você criar o primeiro, ele aparece nesta lista."
              action={
                <Button>
                  <Plus aria-hidden />
                  Novo item
                </Button>
              }
            />
          </CardContent>
        </Card>
      </div>
    </Section>
  </>
);
