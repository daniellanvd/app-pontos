import {
  CalendarClock,
  CircleCheck,
  Inbox,
  Plus,
  Sparkles,
  Timer,
  Trash2,
} from 'lucide-react';
import { Trend } from '@/components/dashboard/trend';
import { ItemStatusBadge } from '@/components/items/item-status-badge';
import { EnvironmentNotice } from '@/components/platform/environment-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { IconTile } from '@/components/ui/icon-tile';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { OptionCard, OptionGroup } from '@/components/ui/option-group';
import { PasswordInput } from '@/components/ui/password-input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { itemStatuses } from '@/lib/items';
import { ColorPickerSample } from '@/components/design-system/color-picker-sample';
import { Sample, Section } from '@/components/design-system/section';

export const Controls = () => (
  <>
    <Section
      id="ds-botoes"
      title="Botões"
      description="Um botão principal por tela. Os demais ficam em contorno ou discretos."
    >
      <Card>
        <CardContent className="grid gap-5">
          <Sample label="Tipos">
            <Button>Principal</Button>
            <Button variant="secondary">Secundário</Button>
            <Button variant="outline">Contorno</Button>
            <Button variant="ghost">Discreto</Button>
            <Button variant="destructive">
              <Trash2 aria-hidden />
              Excluir
            </Button>
            <Button variant="link">Link</Button>
          </Sample>
          <Sample label="Tamanhos e ícone">
            <Button size="sm">Pequeno</Button>
            <Button>Padrão</Button>
            <Button size="lg">Grande</Button>
            <Button>
              <Plus aria-hidden />
              Novo item
            </Button>
            <Button size="icon" variant="outline" aria-label="Adicionar">
              <Plus aria-hidden />
            </Button>
            <Button disabled>Indisponível</Button>
          </Sample>
        </CardContent>
      </Card>
    </Section>

    <Section
      id="ds-selos"
      title="Selos e situações"
      description="Situação sempre com cor e texto juntos. Variação sempre com seta e número."
    >
      <Card>
        <CardContent className="grid gap-5">
          <Sample label="Situações">
            {itemStatuses.map((status) => (
              <ItemStatusBadge key={status} status={status} />
            ))}
          </Sample>
          <Sample label="Selos">
            <Badge>Novo</Badge>
            <Badge variant="secondary">Rascunho</Badge>
            <Badge variant="outline">Opcional</Badge>
            <Badge variant="destructive">Atrasado</Badge>
          </Sample>
          <Sample label="Aviso de ambiente, na cor de contraste">
            <EnvironmentNotice kind="demo" />
            <EnvironmentNotice kind="test" />
          </Sample>
          <Sample label="Bloco de ícone, um tom por assunto">
            <IconTile icon={Sparkles} />
            <IconTile icon={Timer} tone="accent" />
            <IconTile icon={CircleCheck} tone="success" />
            <IconTile icon={Inbox} tone="warning" />
            <IconTile icon={CalendarClock} tone="danger" />
            <IconTile icon={Inbox} tone="neutral" />
            <IconTile icon={Plus} tone="solid" />
          </Sample>
          <Sample label="Variação contra o período anterior">
            <Trend change={12} />
            <Trend change={-8} />
            <Trend change={0} />
            <Trend change={-15} lowerIsBetter />
          </Sample>
        </CardContent>
      </Card>
    </Section>

    <Section
      id="ds-campos"
      title="Campos"
      description="Todo campo tem rótulo visível. A ajuda fica logo abaixo, em uma linha."
    >
      <Card>
        <CardContent className="grid gap-5 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="ds-nome">Nome</FieldLabel>
            <Input id="ds-nome" placeholder="Como aparece na lista" />
            <FieldDescription>Até 80 caracteres.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="ds-situacao">Situação</FieldLabel>
            <Select defaultValue="open">
              <SelectTrigger id="ds-situacao" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Aberto</SelectItem>
                <SelectItem value="in_progress">Em andamento</SelectItem>
                <SelectItem value="done">Concluído</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field className="md:col-span-2">
            <FieldLabel htmlFor="ds-senha">Senha</FieldLabel>
            <PasswordInput id="ds-senha" autoComplete="off" />
            <FieldDescription>
              O botão do olho mostra e esconde o que foi digitado.
            </FieldDescription>
          </Field>
          <div className="grid gap-2.5 md:col-span-2">
            <p className="text-sm font-medium">Uma opção entre poucas</p>
            <OptionGroup
              aria-label="Exemplo de opções"
              defaultValue="mensal"
              className="sm:grid-cols-3"
            >
              <OptionCard value="semanal">
                <span className="font-medium">Semanal</span>
                <span className="text-muted-foreground">Toda segunda.</span>
              </OptionCard>
              <OptionCard value="mensal">
                <span className="font-medium">Mensal</span>
                <span className="text-muted-foreground">No dia 1.</span>
              </OptionCard>
              <OptionCard value="nunca">
                <span className="font-medium">Nunca</span>
                <span className="text-muted-foreground">Sem aviso.</span>
              </OptionCard>
            </OptionGroup>
          </div>
          <ColorPickerSample />
          <Field className="md:col-span-2">
            <FieldLabel htmlFor="ds-observacao">Observação</FieldLabel>
            <Textarea
              id="ds-observacao"
              placeholder="Detalhes que ajudam quem for abrir depois"
            />
          </Field>
          <div className="flex items-center gap-3">
            <Checkbox id="ds-avisar" defaultChecked />
            <Label htmlFor="ds-avisar">Avisar quando o prazo chegar</Label>
          </div>
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="ds-ativo">Ativo</Label>
            <Switch id="ds-ativo" defaultChecked />
          </div>
        </CardContent>
      </Card>
    </Section>
  </>
);
