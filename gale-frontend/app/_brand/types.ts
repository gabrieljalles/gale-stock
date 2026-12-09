/**
 * Identidade visual e textual de uma empresa (white-label).
 *
 * Só entra aqui o que é da MARCA: nome, logo, cores e contatos. O que o dono
 * muda enquanto opera (horários, preços, taxas, pontos) fica no banco e é
 * editado em Configurações — cada empresa roda com o próprio banco.
 */
export type AccentShade =
  | 50
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900;

export interface Brand {
  /** Identificador usado em NEXT_PUBLIC_BRAND. */
  id: string;
  /** Nome curto, no cabeçalho e nos textos ("Galé"). */
  name: string;
  /** Título da aba do navegador. */
  title: string;
  /** Descrição da página (SEO e prévias de link). */
  description: string;
  /** Aviso depois que o cliente confirma o e-mail. */
  welcomeMessage: string;
  /** Selo no topo da página pública de pontos. */
  pointsProgramName: string;
  /** Caminhos dentro de /public. light = para fundo claro. */
  logo: {
    light: string;
    dark: string;
  };
  /** Cidade de reserva enquanto as Configurações ainda não carregaram. */
  defaultCity: string;
  /** Aparecem nos termos de uso. Vazio esconde a informação. */
  contacts: {
    supportPhone: string;
    supportEmail: string;
  };
  colors: {
    /** Fundo das telas. */
    background: string;
    /** Texto de destaque, botões principais, nome da loja. */
    primary: string;
    /** Cor da marca usada em detalhes (o amarelo da Galé). */
    secondary: string;
    /** As mesmas duas no modo escuro. */
    backgroundDark: string;
    primaryDark: string;
    /**
     * Escala de destaque da vitrine, do clarinho (50) ao escuro (900):
     * selos, barra de desconto, pontos, convites. Nas classes do código ela
     * aparece como "amber-*", que passou a ler daqui.
     */
    accent: Record<AccentShade, string>;
  };
}
