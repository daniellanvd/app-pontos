import type { ReactNode } from 'react';
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from 'react-email';

import type { EmailBrand } from '@/emails/email-brand';

interface EmailLayoutProps {
  brand: EmailBrand;
  /** Resumo que aparece na caixa de entrada, ao lado do assunto. */
  preview: string;
  title: string;
  children: ReactNode;
  /** Explica por que a pessoa recebeu a mensagem. */
  footer?: string;
}

/** Moldura de todos os e-mails do projeto: nome, título, conteúdo, assinatura e rodapé. */
export const EmailLayout = ({
  brand,
  preview,
  title,
  children,
  footer,
}: EmailLayoutProps) => (
  <Html lang="pt-BR">
    <Head />
    <Preview>{preview}</Preview>
    <Body
      style={{
        margin: 0,
        padding: '32px 16px',
        backgroundColor: brand.colors.page,
        fontFamily: brand.font,
        color: brand.colors.text,
      }}
    >
      <Container
        style={{
          maxWidth: 520,
          padding: 32,
          backgroundColor: brand.colors.card,
          border: `1px solid ${brand.colors.border}`,
          borderRadius: 10,
        }}
      >
        <Text
          style={{
            margin: '0 0 24px',
            fontSize: 14,
            fontWeight: 600,
            color: brand.colors.muted,
          }}
        >
          {brand.name}
        </Text>
        <Heading
          as="h1"
          style={{ margin: '0 0 12px', fontSize: 22, lineHeight: 1.3 }}
        >
          {title}
        </Heading>
        {children}
        {brand.signature && (
          <Text
            style={{
              margin: '20px 0 0',
              fontSize: 15,
              lineHeight: 1.6,
              whiteSpace: 'pre-line',
            }}
          >
            {brand.signature}
          </Text>
        )}
        {footer && (
          <Section>
            <Hr
              style={{
                margin: '28px 0 16px',
                borderColor: brand.colors.border,
              }}
            />
            <Text
              style={{
                margin: 0,
                fontSize: 13,
                lineHeight: 1.5,
                color: brand.colors.muted,
              }}
            >
              {footer}
            </Text>
          </Section>
        )}
      </Container>
    </Body>
  </Html>
);

export const EmailText = ({ children }: { children: ReactNode }) => (
  <Text style={{ margin: '0 0 16px', fontSize: 16, lineHeight: 1.6 }}>
    {children}
  </Text>
);

/** Texto editável de um e-mail: cada linha em branco começa um parágrafo. */
export const EmailBody = ({ text }: { text: string }) =>
  text
    .split(/\n\s*\n/)
    .filter((paragraph) => paragraph.trim())
    .map((paragraph, index) => (
      <Text
        key={index}
        style={{
          margin: '0 0 16px',
          fontSize: 16,
          lineHeight: 1.6,
          whiteSpace: 'pre-line',
        }}
      >
        {paragraph.trim()}
      </Text>
    ));

interface EmailButtonProps {
  brand: EmailBrand;
  href: string;
  children: ReactNode;
}

export const EmailButton = ({ brand, href, children }: EmailButtonProps) => (
  <Section style={{ margin: '24px 0 8px' }}>
    <Button
      href={href}
      style={{
        padding: '12px 20px',
        backgroundColor: brand.colors.button,
        color: brand.colors.onButton,
        borderRadius: 8,
        fontSize: 15,
        fontWeight: 600,
        textDecoration: 'none',
      }}
    >
      {children}
    </Button>
  </Section>
);
