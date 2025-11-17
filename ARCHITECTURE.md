# 🏗️ Arquitetura do Projeto - Abmix Tech MVP

## 📊 Visão Geral

Este é um marketplace full-stack construído com Next.js 14+, seguindo a arquitetura de **App Router** com separação clara entre camadas.

## 🎯 Princípios de Design

1. **Simplicidade**: Foco no P0 (MVP) - validar tração antes de escalar
2. **Monolito Full-Stack**: Next.js para frontend + backend (API Routes)
3. **Type-Safety**: TypeScript em todo o stack
4. **Database-First**: Prisma ORM com PostgreSQL

## 📁 Estrutura de Pastas

```
marketplace-mvp/
│
├── app/                          # Next.js App Router
│   ├── api/                      # Backend - API Routes
│   │   ├── auth/                 # Autenticação
│   │   │   ├── [...nextauth]/   # NextAuth handler
│   │   │   └── register/        # Registro de usuários
│   │   ├── products/             # CRUD de produtos
│   │   │   ├── route.ts         # GET (listar) / POST (criar)
│   │   │   └── [id]/route.ts    # GET (detalhes)
│   │   ├── checkout/             # Pagamentos
│   │   │   └── route.ts         # POST (criar checkout)
│   │   ├── reviews/              # Avaliações
│   │   │   └── route.ts         # POST (criar review)
│   │   ├── seller/               # Vendedores
│   │   │   └── apply/route.ts   # POST/GET (aplicação)
│   │   └── webhooks/             # Webhooks externos
│   │       └── stripe/route.ts  # Stripe events
│   │
│   ├── (pages)/                  # Frontend - Páginas (futuro)
│   │   ├── explore/             # Catálogo de produtos
│   │   ├── product/[id]/        # Detalhes do produto
│   │   ├── dashboard/           # Dashboard vendedor
│   │   ├── seller/apply/        # Aplicar como vendedor
│   │   └── auth/                # Páginas de autenticação
│   │
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Estilos globais
│
├── lib/                         # Utilitários compartilhados
│   ├── auth.ts                  # Configuração NextAuth
│   ├── prisma.ts                # Cliente Prisma (singleton)
│   └── utils.ts                 # Helpers (futuro)
│
├── prisma/
│   └── schema.prisma            # Schema do banco de dados
│
├── types/                       # Tipos TypeScript
│   └── next-auth.d.ts          # Extensão de tipos NextAuth
│
├── public/                      # Arquivos estáticos
│
└── components/                  # Componentes React (futuro)
    └── ui/                      # shadcn/ui components
```

## 🔄 Fluxo de Dados

### 1. Autenticação (NextAuth)
```
User → /api/auth/signin → NextAuth → Prisma → PostgreSQL
                            ↓
                    JWT Token + Session Cookie
                            ↓
                    Protected API Routes
```

### 2. Registro de Vendedor
```
User (Logged) → POST /api/seller/apply → Prisma → Seller (PENDING)
                                            ↓
                                    Admin Manual Approval
                                            ↓
                                    Seller (APPROVED)
```

### 3. Criação de Produto
```
Seller → POST /api/products → Validation → Prisma → Product (active: true)
```

### 4. Fluxo de Compra (Core do MVP)
```
1. Buyer → POST /api/checkout { productId }
           ↓
2. API cria Order (PENDING_PAYMENT)
           ↓
3. API cria Payment Intent (Stripe)
           ↓
4. Buyer preenche cartão → Stripe processa
           ↓
5. Webhook /api/webhooks/stripe recebe event
           ↓
6. payment_intent.succeeded → Order (ESCROW_HELD)
           ↓
7. Payment (SUCCEEDED) + deliveryUrl gerado
           ↓
8. Após 7 dias OU confirmação manual → Transfer para Seller
           ↓
9. Order (COMPLETED) → Buyer pode deixar Review
```

### 5. Sistema de Reviews
```
Buyer (Order COMPLETED) → POST /api/reviews
                              ↓
                     Review (rating + comment)
                              ↓
                   Atualiza média do Product
```

## 🗄️ Modelo de Dados (Prisma)

### Relações Principais

```
User (1) ←→ (0..1) Seller
User (1) ←→ (N) Orders
User (1) ←→ (N) Reviews

Seller (1) ←→ (N) Products
Seller (1) ←→ (N) Payments

Product (1) ←→ (N) Orders
Product (1) ←→ (N) Reviews

Order (1) ←→ (1) Payment
Order (1) ←→ (0..1) Review
```

### Enums

- **UserRole**: BUYER, SELLER, ADMIN
- **SellerStatus**: PENDING, APPROVED, REJECTED, SUSPENDED
- **OrderStatus**: PENDING_PAYMENT, PAID, ESCROW_HELD, COMPLETED, REFUNDED, DISPUTED
- **PaymentStatus**: PENDING, PROCESSING, SUCCEEDED, FAILED, REFUNDED

## 🔐 Autenticação e Autorização

### NextAuth Strategy
- **Session**: JWT (stateless)
- **Providers**: Credentials (email/senha) + Google OAuth

### Proteção de Rotas

```typescript
// API Route protegida
const session = await getServerSession(authOptions)
if (!session) return 401

// Verificar role
if (session.user.role !== 'SELLER') return 403

// Verificar seller aprovado
const seller = await prisma.seller.findUnique({
  where: { userId: session.user.id }
})
if (seller?.status !== 'APPROVED') return 403
```

## 💳 Integração com Stripe

### Modo Atual (MVP)
```
Payment Intent (Standard)
→ Fundos vão para conta da plataforma
→ Manual transfer para vendedor após 7 dias
```

### Modo Ideal (P1)
```
Stripe Connect (Connected Accounts)
→ Onboarding de vendedores
→ Payment Intent com transfer_data
→ Escrow automático + Payout automático
```

## 🎨 Frontend (Futuro - P0 tem apenas Home)

### Stack
- Next.js App Router (Server Components + Client Components)
- Tailwind CSS
- shadcn/ui
- React Hook Form + Zod

### Padrões
- Server Components para páginas estáticas
- Client Components para interatividade
- Server Actions para mutations (alternativa a API Routes)

## 🚀 Deployment

### Recomendado: Vercel
```
Next.js App → Vercel
PostgreSQL → Neon / Supabase / Railway
Uploads → Vercel Blob / S3
```

### Variáveis de Ambiente (Produção)
```
DATABASE_URL=postgresql://...
NEXTAUTH_URL=https://seudominio.com
NEXTAUTH_SECRET=production-secret-32-chars
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## 📈 Escalabilidade (P1/P2)

### Quando Crescer
1. **Separar Backend**: NestJS ou Fastify
2. **Caching**: Redis para sessions/products
3. **CDN**: Cloudflare para static assets
4. **Queue**: BullMQ para processamento assíncrono
5. **Search**: Algolia ou Elasticsearch
6. **Monitoring**: Sentry + Vercel Analytics

### Microserviços (P2)
```
Frontend (Next.js)
    ↓
API Gateway
    ↓
├── Auth Service (NextAuth)
├── Product Service
├── Payment Service (Stripe)
├── Notification Service (Email/SMS)
└── Analytics Service
```

## 🧪 Testing (Futuro)

```
Unit Tests → Jest + Testing Library
E2E Tests → Playwright
API Tests → Supertest
Database → Prisma Test Environment
```

## 📊 Monitoramento

### Métricas Chave (P0)
- GMV (Gross Merchandise Value)
- Conversão: Visitante → Compra
- Taxa de aprovação de vendedores
- Tempo médio de escrow

### Tools
- Vercel Analytics (tráfego)
- Stripe Dashboard (pagamentos)
- Prisma Studio (dados)

## 🔒 Segurança

### Implementado
- ✅ Passwords com bcrypt (10 rounds)
- ✅ JWT tokens assinados
- ✅ Stripe webhook signature verification
- ✅ SQL Injection protection (Prisma)
- ✅ CORS configurado
- ✅ Environment variables

### TODO (P1)
- [ ] Rate limiting
- [ ] CSRF tokens
- [ ] Input sanitization
- [ ] File upload validation
- [ ] 2FA
- [ ] Audit logs

## 📝 Convenções de Código

### TypeScript
```typescript
// Use interfaces para objetos
interface User { ... }

// Use types para unions/primitives
type Status = 'active' | 'inactive'

// Sempre tipagem explícita em funções públicas
export async function getUser(id: string): Promise<User | null>
```

### API Routes
```typescript
// Sempre validar com Zod
const schema = z.object({ ... })
const data = schema.parse(body)

// Sempre try/catch
try {
  // logic
} catch (error) {
  return NextResponse.json({ error }, { status: 500 })
}
```

### Prisma
```typescript
// Use select para otimizar queries
const user = await prisma.user.findUnique({
  where: { id },
  select: { id: true, name: true } // Não traz tudo
})

// Use include para relações
const product = await prisma.product.findUnique({
  where: { id },
  include: { seller: true, reviews: true }
})
```

---

**Esta arquitetura foi desenhada para validar o P0 rapidamente e escalar gradualmente conforme a tração aumenta.**
