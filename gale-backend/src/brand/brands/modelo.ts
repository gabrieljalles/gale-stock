import { Brand } from '../brand.types';

// Marca neutra, ponto de partida de uma empresa nova. Para criar uma marca:
// copie este arquivo com o id da empresa, troque os valores e registre-o em
// src/brand/index.ts. Guia completo em docs/nova-marca.md.
const modelo: Brand = {
  id: 'modelo',
  name: 'Seu Disk',
  fullName: 'Seu Disk - Delivery de bebidas',
  mailFrom: 'Seu Disk - Delivery de bebidas',
  mailSubjects: {
    verification: 'Confirme seu e-mail',
    passwordReset: 'Alteração de senha',
  },
  cnpj: '',
  address: '',
  emailLogoUrl: '',
  emailColors: { accent: '#0369a1', accentText: '#ffffff' },
  defaultCity: '',
  defaultState: '',
  tierNames: [
    'Bronze',
    'Prata',
    'Ouro',
    'Platina',
    'Diamante',
    'Elite',
    'Lenda',
  ],
};

export default modelo;
