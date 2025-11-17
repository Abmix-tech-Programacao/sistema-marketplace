# 🎯 Próximos Passos - Configuração Inicial

## 1️⃣ Configurar PostgreSQL

Você precisa ter o PostgreSQL instalado e rodando. Escolha uma opção:

### Opção A: PostgreSQL Local
```bash
# Windows - Instalar PostgreSQL
# Download: https://www.postgresql.org/download/windows/

# Após instalação, criar banco:
psql -U postgres
CREATE DATABASE marketplace_mvp;
\q
```

### Opção B: Docker (Recomendado)
```bash
docker run --name marketplace-postgres -e POSTGRES_PASSWORD=senha123 -e POSTGRES_DB=marketplace_mvp -p 5432:5432 -d postgres:15
```

### Opção C: Serviço na Nuvem
- [Neon](https://neon.tech) - PostgreSQL serverless (gratuito)
- [Supabase](https://supabase.com) - Gratuito com 500MB
- [Railway](https://railway.app) - Deploy fácil

## 2️⃣ Configurar Variáveis de Ambiente

Edite o arquivo `.env` na raiz do projeto:

```env
# 1. PostgreSQL - Atualize com suas credenciais
DATABASE_URL="postgresql://postgres:senha123@localhost:5432/marketplace_mvp?schema=public"

# 2. NextAuth Secret - Gere um novo
# Execute: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="cole-o-secret-gerado-aqui"

# 3. Stripe (Modo Test)
# Obtenha em: https://dashboard.stripe.com/test/apikeys
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="" # Deixe vazio por enquanto

# 4. Google OAuth (Opcional para MVP)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

## 3️⃣ Gerar Secret do NextAuth

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Copie o resultado e cole no `.env` como `NEXTAUTH_SECRET`

## 4️⃣ Criar Conta Stripe (Teste)

1. Acesse: https://dashboard.stripe.com/register
2. Crie uma conta (modo teste é gratuito)
3. Vá em: **Developers** → **API Keys**
4. Copie a **Secret key** (sk_test_...) e **Publishable key** (pk_test_...)
5. Cole no arquivo `.env`

## 5️⃣ Executar Migrações

```bash
# Gerar Prisma Client
npx prisma generate

# Criar tabelas no banco
npx prisma db push
```

## 6️⃣ Iniciar o Servidor

```bash
npm run dev
```

Acesse: http://localhost:3000

## 7️⃣ Testar o Fluxo Completo

### Criar Usuário
1. Ir para http://localhost:3000
2. Clicar em "Cadastrar"
3. Preencher nome, email e senha

### Aplicar como Vendedor
1. Fazer login
2. Ir para http://localhost:3000/seller/apply
3. Preencher formulário de aplicação

### Aprovar Vendedor (Manualmente no Prisma Studio)
```bash
npx prisma studio
```
1. Abrir tabela `sellers`
2. Encontrar seu registro
3. Mudar `status` de `PENDING` para `APPROVED`
4. Salvar

### Criar Produto
1. Ir para Dashboard do Vendedor
2. Criar novo produto (título, descrição, preço, categoria)
3. Adicionar link do arquivo

### Comprar Produto
1. Fazer logout
2. Criar nova conta (comprador)
3. Ir para "Explorar"
4. Clicar em um produto
5. Comprar (usar cartão de teste do Stripe)

**Cartão de teste Stripe:**
- Número: 4242 4242 4242 4242
- Data: Qualquer data futura
- CVC: Qualquer 3 dígitos
- CEP: Qualquer

### Avaliar Produto
1. Após compra completada
2. Ir para histórico de pedidos
3. Avaliar produto (1-5 estrelas + comentário)

## 8️⃣ Configurar Webhook Stripe (Opcional para MVP)

Para testar webhooks localmente:

```bash
# Instalar Stripe CLI
# https://stripe.com/docs/stripe-cli

# Login
stripe login

# Forward webhooks para localhost
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copie o webhook signing secret (whsec_...) e cole no `.env`

## 🐛 Troubleshooting

### Erro: "Cannot connect to database"
- Verifique se PostgreSQL está rodando
- Teste conexão: `psql -U postgres -d marketplace_mvp`
- Confirme URL no `.env`

### Erro: "Prisma Client not found"
```bash
npx prisma generate
```

### Erro: "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Porta 3000 já em uso
```bash
# Verificar processo
netstat -ano | findstr :3000

# Matar processo
taskkill /PID <numero_do_pid> /F

# Ou usar outra porta
PORT=3001 npm run dev
```

## ✅ Checklist Antes de Começar

- [ ] PostgreSQL instalado e rodando
- [ ] Arquivo `.env` configurado
- [ ] `npm install` executado
- [ ] `npx prisma generate` executado
- [ ] `npx prisma db push` executado
- [ ] Conta Stripe criada (modo teste)
- [ ] `npm run dev` funcionando

## 📚 Recursos Úteis

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth Docs](https://next-auth.js.org)
- [Stripe Docs](https://stripe.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🚀 Pronto para Deploy?

Quando estiver pronto para colocar em produção:

1. **Vercel** (Recomendado para Next.js)
   - Conecte seu repositório GitHub
   - Configure variáveis de ambiente
   - Deploy automático

2. **Banco de Dados**
   - Use Neon, Supabase ou Railway
   - Atualize `DATABASE_URL` no Vercel

3. **Stripe**
   - Troque para chaves LIVE
   - Configure webhooks em produção
   - Ative Stripe Connect

---

**Dúvidas?** Abra uma issue ou consulte a documentação no README.md
