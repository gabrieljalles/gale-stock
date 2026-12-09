import { Brand } from '../brand.types';

// Marca original. Não mudar nada aqui sem querer mudar a Galé de verdade:
// é a referência do design salvo na tag design-gale-v1.
const gale: Brand = {
  id: 'gale',
  name: 'Galé',
  fullName: 'Galé - Delivery de bebidas',
  mailFrom: '🍻Galé - Delivery de bebidas🍻',
  mailSubjects: {
    verification: '🍺 VERIFIQUE SEU E-MAIL 🍺',
    passwordReset: '🔐 ALTERAÇÃO DE SENHA 🔐',
  },
  cnpj: '58.369.590/0001-04',
  address: 'Rua Gerôncio chaves, 564 - Jardim do rosário - Ituiutaba',
  emailLogoUrl:
    'https://bfu8xmr6kg.ufs.sh/f/oK9fzCAtRnIfdQ5CN4bEujybQ21NSRmzkHaYXGxBfdOre5Ag',
  emailColors: { accent: '#f8bd1e', accentText: '#000000' },
  defaultCity: 'Ituiutaba',
  defaultState: 'MG',
  tierNames: [
    'Recruta dos Cervejeiros',
    'Aprendiz da Taberna',
    'Sommelier de Lúpulo',
    'Mestre Cervejeiro',
    'Guardião do Barril',
    'Barão do Malte',
    'Comandante de uma Legião de Cervejeiros',
  ],
};

export default gale;
