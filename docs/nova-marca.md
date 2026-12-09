# Como colocar o sistema em uma empresa nova (white-label)

O mesmo código serve qualquer disk bebidas. O que muda de uma empresa para outra fica em duas camadas:

| Camada | O que guarda | Onde fica | Quem muda |
|---|---|---|---|
| **Marca** | Nome, logo, cores, contatos, textos de boas-vindas, remetente e rodapé dos e-mails, nomes iniciais dos títulos de pontos, cidade inicial | Arquivos no código: `gale-frontend/app/_brand/brands/<id>.ts` e `gale-backend/src/brand/brands/<id>.ts` | Você, uma vez, ao vender o sistema |
| **Operação** | Produtos, estoque, preços, horários, frete, taxas, fiado, regras e títulos de pontos, cidade do mapa, clientes, vendas | Banco de dados da empresa | O dono da loja, em **Configurações** e nas outras telas |

**Cada empresa roda com o próprio banco de dados.** Assim os clientes, as vendas e o fiado de uma loja nunca se misturam com os de outra, e a Galé continua intacta.

## O design original da Galé está salvo

- Tag `design-gale-v1` e branch `gale-original`: o código exatamente como estava antes da generalização.
- A marca `gale` reproduz esse design. Sem configurar nada, o sistema sobe como Galé.

## Passo a passo para uma empresa nova

Exemplo: uma loja chamada "Gelada Express", com id `gelada`.

### 1. Criar a marca no frontend

1. Copie `gale-frontend/app/_brand/brands/modelo.ts` para `gelada.ts`.
2. Preencha `id: "gelada"`, nome, título da aba, mensagem de boas-vindas, nome do programa de pontos, telefone e e-mail de atendimento e a cidade.
3. **Cores:**
   - `background`: fundo das telas.
   - `primary`: botões e textos principais.
   - `secondary`: cor da marca.
   - `accent`: uma escala de 10 tons, do 50 (bem claro) ao 900 (bem escuro). É usada em selos, barra de desconto, pontos e convites. Dá para copiar uma escala pronta do Tailwind (sky, emerald, rose, violet…).
4. **Logos:** coloque dois PNG quadrados em `gale-frontend/public/brands/gelada/`, `logo-light.png` (para fundo claro) e `logo-dark.png` (para fundo escuro).
5. Registre a marca em `gale-frontend/app/_brand/index.ts`: importe o arquivo e adicione `gelada` à lista `BRANDS`.

### 2. Criar a marca no backend

1. Copie `gale-backend/src/brand/brands/modelo.ts` para `gelada.ts`.
2. Preencha:
   - nome e remetente dos e-mails;
   - assuntos dos e-mails;
   - CNPJ e endereço do rodapé (vazio esconde a linha);
   - URL pública do logo do e-mail (vazio esconde o logo);
   - cores do botão do e-mail;
   - cidade e UF iniciais;
   - os 7 nomes dos títulos de pontos.
3. Registre a marca em `gale-backend/src/brand/index.ts`.

### 3. Criar o banco da empresa

1. Crie um banco PostgreSQL novo, por exemplo um projeto novo no Neon.
2. No `.env` do backend dessa instalação, coloque o `DATABASE_URL` novo, um `JWT_SECRET` novo e próprio, e `BRAND=gelada`.
3. Rode `npx prisma migrate deploy` para criar as tabelas.
4. Cadastre o dono pelo site e promova a conta para Admin direto no banco. Depois disso, ele promove os outros pela tela Usuários.

### 4. Subir o frontend

No `.env.local` do frontend dessa instalação, coloque `NEXT_PUBLIC_BRAND=gelada` e o endereço do backend dela. O valor da marca entra na hora do build, então trocar de marca pede reiniciar o `next dev` ou gerar um build novo.

### 5. O dono configura a operação

No primeiro acesso, o dono ajusta em **Configurações**:

- horários;
- frete e cidade;
- taxas da maquininha;
- preço noturno e comissão do iFood;
- limite do fiado;
- Simples Nacional;
- teto de cashback.

Depois cadastra fornecedores, produtos e a primeira compra de estoque. Se quiser, também renomeia os títulos de pontos em **Promoções → Tiers da rede**.

## O que ainda é igual para todas as marcas

Isto ainda não muda por marca:

- **Layout das telas:** a disposição dos elementos é a mesma; só nome, logo e cores mudam.
- **Fonte:** Roboto.
- **Categorias de produto** (Cervejas, Destilados, Tabacaria…), em `app/_constants/product.ts`.
- **Textos dos termos de uso:** o nome da empresa entra sozinho, mas o restante do texto é igual.
- **Cores de status**, iguais em todas as lojas: Kanban, alertas de validade e cores do menu lateral.

Se uma proposta pedir um layout realmente diferente (outra página inicial, outro cabeçalho), o caminho é a marca escolher qual componente usar. Isso ainda não foi feito.
