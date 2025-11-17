# 🚀 Abmix Tech - Marketplace MVP de Automações

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).



Marketplace simplificado para compra e venda de automações com pagamento seguro via escrow.## Getting Started



## 📋 Tecnologias (Stack)First, run the development server:



- **Frontend & Backend**: Next.js 14+ (App Router)```bash

- **Linguagem**: TypeScriptnpm run dev

- **Banco de Dados**: PostgreSQL# or

- **ORM**: Prismayarn dev

- **Autenticação**: NextAuth.js# or

- **Pagamentos**: Stripe Connectpnpm dev

- **Styling**: Tailwind CSS# or

bun dev

## 🎯 Funcionalidades P0 (MVP)```



### ✅ ImplementadoOpen [http://localhost:3000](http://localhost:3000) with your browser to see the result.



1. **Autenticação**You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

   - Login com email/senha

   - Registro de usuáriosThis project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

   - Suporte para OAuth (Google) - configurável

## Learn More

2. **Vendedores**

   - Formulário de aplicação para ser vendedorTo learn more about Next.js, take a look at the following resources:

   - Aprovação manual de vendedores (status PENDING/APPROVED/REJECTED)

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

3. **Produtos (Automações)**- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

   - CRUD completo de produtos

   - Upload de arquivos/linksYou can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

   - Categorização

   - Listagem pública## Deploy on Vercel



4. **Checkout & Escrow**The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

   - Integração com Stripe

   - Pagamento com retenção (escrow)Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

   - Webhooks para processar pagamentos

5. **Reviews**
   - Sistema de avaliações (1-5 estrelas)
   - Comentários opcionais
   - Apenas após compra completada

6. **Pedidos**
   - Rastreamento de status
   - Histórico de compras

## 🚀 Como Iniciar

### 1. Pré-requisitos

- Node.js 18+ instalado
- PostgreSQL instalado e rodando
- Conta no Stripe (para pagamentos)

### 2. Configuração do Banco de Dados

```bash
# Crie um banco PostgreSQL
createdb marketplace_mvp

# Ou usando pgAdmin/DBeaver, crie um banco chamado: marketplace_mvp
```

### 3. Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
copy .env.example .env
```

Edite o arquivo `.env` e configure:

```env
# Database - Atualize com suas credenciais PostgreSQL
DATABASE_URL="postgresql://seu_usuario:sua_senha@localhost:5432/marketplace_mvp?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="gere-um-secret-com-openssl-rand-base64-32"

# Stripe (obtenha em https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..." # Configurar após criar webhook
```

### 4. Instalar Dependências

```bash
npm install
```

### 5. Executar Migrações do Prisma

```bash
# Gerar cliente Prisma
npx prisma generate

# Criar tabelas no banco
npx prisma db push

# Ou criar migração
npx prisma migrate dev --name init
```

### 6. (Opcional) Popular Banco com Dados de Teste

```bash
npx prisma db seed
```

### 7. Executar o Projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

## 📁 Estrutura do Projeto

```
marketplace-mvp/
├── app/
│   ├── api/
│   │   ├── auth/          # NextAuth routes
│   │   ├── products/      # CRUD de produtos
│   │   ├── checkout/      # Checkout com Stripe
│   │   ├── reviews/       # Sistema de reviews
│   │   ├── seller/        # Aplicação de vendedor
│   │   └── webhooks/      # Webhooks do Stripe
│   ├── explore/           # Página de catálogo
│   ├── product/[id]/      # Detalhes do produto
│   ├── dashboard/         # Dashboard do vendedor
│   └── page.tsx           # Home
├── lib/
│   ├── auth.ts            # Configuração NextAuth
│   └── prisma.ts          # Cliente Prisma
├── prisma/
│   └── schema.prisma      # Schema do banco
└── types/
    └── next-auth.d.ts     # Tipos TypeScript
```

## 🗄️ Modelos do Banco de Dados

- **User**: Usuários (compradores e vendedores)
- **Seller**: Perfil de vendedor
- **Product**: Automações à venda
- **Order**: Pedidos/Compras
- **Payment**: Registro de pagamentos
- **Review**: Avaliações de produtos
- **Account/Session**: NextAuth

## 🔐 Stripe Connect (Escrow)

Para implementar escrow real com Stripe:

1. Configure Stripe Connect no seu dashboard
2. Implemente onboarding de vendedores com Connected Accounts
3. Use `transfer_data` ou `application_fee` nos Payment Intents
4. Configure webhook para `payment_intent.succeeded`

## 📝 Próximos Passos (P1/P2)

### P1 - Crescimento
- [ ] Mensagens comprador ↔ vendedor
- [ ] Busca e filtros avançados
- [ ] Planos de comissão (Bronze/Prata/Ouro)
- [ ] Analytics do vendedor
- [ ] Sistema de disputas

### P2 - Escala
- [ ] Impulsionamento de produtos (CPC/CPA)
- [ ] API pública
- [ ] Webhooks para integrações
- [ ] Multi-idioma
- [ ] App mobile

## 🛠️ Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar em produção
npm start

# Prisma Studio (visualizar banco)
npx prisma studio

# Verificar schema
npx prisma validate

# Resetar banco (cuidado!)
npx prisma migrate reset
```

## 🐛 Troubleshooting

### Erro de conexão com PostgreSQL
- Verifique se o PostgreSQL está rodando
- Confirme credenciais no `.env`
- Teste a conexão: `psql -U seu_usuario -d marketplace_mvp`

### Erro do Prisma Client
```bash
npx prisma generate
```

### Erro do NextAuth
- Verifique se `NEXTAUTH_SECRET` está configurado
- Gere um novo: `openssl rand -base64 32`

## 📄 Licença

MIT

## 👨‍💻 Autor

Desenvolvido para validar o P0 (MVP) do marketplace de automações.

---

**Foco do P0**: Provar que compradores pagarão por automações através da plataforma com escrow.
