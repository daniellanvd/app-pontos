export type ThemeStyle = 'clean' | 'gradient' | 'glass';
export type ThemeMode = 'light' | 'dark';
export type ThemeFont = 'modern' | 'friendly' | 'elegant';

export interface AppLogo {
  src: string;
  width: number;
  height: number;
  /** Use `false` quando a imagem já mostra o nome do projeto. */
  showName: boolean;
  /** Preenchido pelo sistema quando a imagem foi enviada em Configurações. */
  isUploaded?: boolean;
}

interface AppConfig {
  name: string;
  tagline: string;
  contactEmail: string;
  /** Arquivo em `public/`, com o tamanho real da imagem. Sem logomarca, `null`. */
  logo: AppLogo | null;
  theme: {
    color: string;
    style: ThemeStyle;
    mode: ThemeMode;
    font: ThemeFont;
    /** Cor de contraste, em hexadecimal. Sem ela, o tema escolhe uma que se destaque da cor principal. */
    contrast?: string;
  };
}

/*
  Valores iniciais do projeto. Nome, frase, contato, logomarca e tema também
  podem ser editados em /app/configuracoes: o que for salvo lá vale mais do que
  este arquivo.
*/
export const appConfig: AppConfig = {
  name: 'Pontos do Lar',
  tagline: 'Um caderno de pontos para conversar sobre o dia em família.',
  contactEmail: '',
  logo: null,
  theme: {
    color: '#7c29a8',
    style: 'glass',
    mode: 'dark',
    font: 'modern',
  },
};
