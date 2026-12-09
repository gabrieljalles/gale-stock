import type { Brand } from "../types";

// Marca neutra, ponto de partida de uma empresa nova. Copie este arquivo com
// o id da empresa, troque os valores e registre em app/_brand/index.ts.
// Guia completo em docs/nova-marca.md.
const modelo: Brand = {
  id: "modelo",
  name: "Seu Disk",
  title: "Seu Disk - Delivery de bebidas",
  description: "Peça bebidas geladas pelo celular e receba em casa.",
  welcomeMessage: "Seja muito bem-vindo!",
  pointsProgramName: "Programa de pontos",
  logo: {
    light: "/brands/modelo/logo-light.png",
    dark: "/brands/modelo/logo-dark.png",
  },
  defaultCity: "",
  contacts: {
    supportPhone: "",
    supportEmail: "",
  },
  colors: {
    background: "#f7f9fb",
    primary: "#102a43",
    secondary: "#0ea5e9",
    backgroundDark: "#102a43",
    primaryDark: "#f7f9fb",
    // Azul-céu do Tailwind: bem diferente do âmbar, pra ver a troca na hora.
    accent: {
      50: "#f0f9ff",
      100: "#e0f2fe",
      200: "#bae6fd",
      300: "#7dd3fc",
      400: "#38bdf8",
      500: "#0ea5e9",
      600: "#0284c7",
      700: "#0369a1",
      800: "#075985",
      900: "#0c4a6e",
    },
  },
};

export default modelo;
