import type { Brand } from "../types";

// Marca original. É a referência do design salvo na tag design-gale-v1:
// mudar algo aqui muda a Galé de verdade.
const gale: Brand = {
  id: "gale",
  name: "Galé",
  title: "Galé - Disk bebidas",
  description: "Created By Gabriel Jalles Ferreira Mota",
  welcomeMessage: "Seja muito bem vindo a família Galé.",
  pointsProgramName: "Programa de pontos Galé",
  logo: {
    light: "/brands/gale/logo-light.png",
    dark: "/brands/gale/logo-dark.png",
  },
  defaultCity: "Ituiutaba",
  contacts: {
    supportPhone: "(34) 99799-2403",
    supportEmail: "galedeliverydebebidas@gmail.com",
  },
  colors: {
    background: "#f8fdfc",
    primary: "#131e33",
    secondary: "#f8bd1e",
    backgroundDark: "#131e33",
    primaryDark: "#f8fdfc",
    // Âmbar padrão do Tailwind: é o que a Galé sempre usou.
    accent: {
      50: "#fffbeb",
      100: "#fef3c7",
      200: "#fde68a",
      300: "#fcd34d",
      400: "#fbbf24",
      500: "#f59e0b",
      600: "#d97706",
      700: "#b45309",
      800: "#92400e",
      900: "#78350f",
    },
  },
};

export default gale;
