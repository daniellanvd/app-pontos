import { Card, CardContent } from '@/components/ui/card';
import { Section } from '@/components/design-system/section';
import {
  themeFontLabels,
  themeModeLabels,
  themeStyleLabels,
  type Project,
} from '@/lib/project';
import { resolveBrandColor } from '@/lib/theme';
import { cn } from '@/lib/utils';
import { getProject } from '@/server/queries/project';

const identityOf = ({ name, theme }: Project) => [
  { label: 'Nome', value: name },
  { label: 'Estilo', value: themeStyleLabels[theme.style] },
  { label: 'Modo inicial', value: themeModeLabels[theme.mode] },
  { label: 'Fonte', value: themeFontLabels[theme.font] },
];

const colors = [
  { name: 'Marca', use: 'Ação principal e item ativo', swatch: 'bg-primary' },
  { name: 'Marca suave', use: 'Fundo de ícone', swatch: 'bg-brand-soft' },
  {
    name: 'Destaque',
    use: 'Segunda cor do degradê',
    swatch: 'bg-brand-accent',
  },
  { name: 'Contraste', use: 'Aviso de ambiente', swatch: 'bg-contrast' },
  { name: 'Fundo', use: 'Página', swatch: 'bg-background' },
  { name: 'Superfície', use: 'Cards e painéis', swatch: 'bg-card' },
  { name: 'Neutro', use: 'Áreas de apoio', swatch: 'bg-muted' },
  { name: 'Sucesso', use: 'Concluído e conectado', swatch: 'bg-success' },
  { name: 'Atenção', use: 'Pendente e prazo perto', swatch: 'bg-warning' },
  { name: 'Erro', use: 'Falha e exclusão', swatch: 'bg-destructive' },
  { name: 'Gráfico 1', use: 'Série principal', swatch: 'bg-chart-1' },
  { name: 'Gráfico 2', use: 'Segunda série', swatch: 'bg-chart-2' },
  { name: 'Gráfico 3', use: 'Terceira série', swatch: 'bg-chart-3' },
];

const typeScaleOf = ({ name, tagline }: Project) => [
  {
    label: 'Título de página',
    className: 'font-heading text-3xl font-semibold sm:text-4xl',
    sample: name,
  },
  {
    label: 'Título de seção',
    className: 'font-heading text-2xl font-semibold',
    sample: 'O que precisa da sua atenção',
  },
  {
    label: 'Título de card',
    className: 'text-base font-medium',
    sample: 'Atividade recente',
  },
  {
    label: 'Texto',
    className: 'text-sm',
    sample: tagline,
  },
  {
    label: 'Texto de apoio',
    className: 'text-muted-foreground text-sm',
    sample: 'Atualizado há 5 minutos',
  },
  {
    label: 'Número',
    className: 'text-3xl font-semibold tracking-tight tabular-nums',
    sample: '1.248',
  },
];

export const Foundations = async () => {
  const project = await getProject();
  const brandColor = resolveBrandColor(project.theme.color);
  const typeScale = typeScaleOf(project);

  return (
    <>
      <Section
        id="ds-identidade"
        title="Identidade"
        description="Vem das configurações do projeto. Trocar a cor em Configurações > Aparência muda o projeto inteiro."
      >
        <Card>
          <CardContent className="flex flex-wrap items-center gap-6">
            <span
              aria-hidden
              className="brand-surface brand-glow grid size-16 shrink-0 place-items-center rounded-2xl text-2xl font-bold"
            >
              {project.name.charAt(0).toUpperCase()}
            </span>
            <dl className="grid flex-1 grid-cols-2 gap-x-8 gap-y-3 text-sm sm:grid-cols-5">
              {identityOf(project).map(({ label, value }) => (
                <div key={label} className="grid gap-0.5">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
              <div className="grid gap-0.5">
                <dt className="text-muted-foreground">Cor</dt>
                <dd className="flex items-center gap-2 font-medium tabular-nums">
                  <span
                    aria-hidden
                    className="size-4 rounded-full border"
                    style={{ backgroundColor: brandColor }}
                  />
                  {brandColor}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </Section>

      <Section
        id="ds-cores"
        title="Cores"
        description="Use sempre pelo nome, nunca por um valor fixo. Assim o modo claro, o escuro e a troca de cor continuam funcionando."
      >
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {colors.map(({ name, use, swatch }) => (
            <li key={name} className="surface grid gap-2 rounded-xl p-3">
              <span
                aria-hidden
                className={cn('h-14 rounded-lg border', swatch)}
              />
              <div className="grid gap-0.5">
                <p className="text-sm font-medium">{name}</p>
                <p className="text-muted-foreground text-xs">{use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="ds-tipografia"
        title="Tipografia"
        description="Poucos tamanhos, sempre os mesmos. Números usam algarismos alinhados para não pular quando mudam."
      >
        <Card>
          <CardContent className="grid gap-5">
            {typeScale.map(({ label, className, sample }) => (
              <div
                key={label}
                className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6"
              >
                <p className="text-muted-foreground text-xs font-medium">
                  {label}
                </p>
                <p className={className}>{sample}</p>
              </div>
            ))}
            <div className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6">
              <p className="text-muted-foreground text-xs font-medium">
                Rótulo
              </p>
              <p className="eyebrow">Visão geral</p>
            </div>
          </CardContent>
        </Card>
      </Section>
    </>
  );
};
