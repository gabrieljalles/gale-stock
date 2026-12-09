/**
 * Identidade de uma empresa que usa o sistema (white-label).
 *
 * Aqui fica só o que é da MARCA e não muda no dia a dia: nome, endereço,
 * CNPJ, logo dos e-mails e os valores iniciais de uma loja nova. Tudo que o
 * dono ajusta enquanto opera (horários, preços, taxas, regras de pontos)
 * continua no banco, em Configurações — cada empresa tem o seu banco.
 */
export interface Brand {
  /** Identificador usado na variável de ambiente BRAND. */
  id: string;
  /** Nome curto, como aparece em textos ("conta do Galé"). */
  name: string;
  /** Nome completo do remetente e do rodapé ("Galé - Delivery de bebidas"). */
  fullName: string;
  /** Remetente dos e-mails. */
  mailFrom: string;
  mailSubjects: {
    verification: string;
    passwordReset: string;
  };
  /** Linha de CNPJ do rodapé dos e-mails. Vazio esconde a linha. */
  cnpj: string;
  /** Endereço do rodapé dos e-mails. */
  address: string;
  /** Imagem pública (URL) do logo usado nos e-mails. Vazio esconde o logo. */
  emailLogoUrl: string;
  /** Cor do botão e do rodapé dos e-mails, e a cor do texto sobre ela. */
  emailColors: {
    accent: string;
    accentText: string;
  };
  /** Cidade e UF iniciais de uma loja que ainda não salvou Configurações. */
  defaultCity: string;
  defaultState: string;
  /**
   * Nomes dos 7 títulos do programa de pontos, do nível 0 ao 6. São só o
   * ponto de partida de uma loja nova: depois o Admin renomeia em
   * Promoções → Tiers da rede. Multiplicadores e metas não mudam por marca.
   */
  tierNames: [string, string, string, string, string, string, string];
}
