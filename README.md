# InvestPro - Plataforma de Investimentos HYIP

Uma plataforma completa de investimentos estilo HYIP construída com Next.js 15, TypeScript, Tailwind CSS e PostgreSQL.

## 🚀 Funcionalidades

### Para Investidores
- ✅ Dashboard completo com estatísticas em tempo real
- ✅ Múltiplos planos de investimento com diferentes retornos
- ✅ Sistema de lucros diários automáticos
- ✅ Programa de referência multinível (5 níveis)
- ✅ Sistema de depósitos e saques
- ✅ Histórico completo de transações
- ✅ Visualização de indicados e comissões

### Para Administradores
- ✅ Painel administrativo completo
- ✅ Gerenciamento de usuários
- ✅ Configuração de planos de investimento
- ✅ Aprovação de depósitos e saques
- ✅ Configuração de percentuais de referência
- ✅ Controle de sistema e manutenção

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 15 com App Router
- **Linguagem**: TypeScript 5
- **Banco de Dados**: PostgreSQL (Neon)
- **ORM**: Prisma
- **Autenticação**: NextAuth.js
- **Estilização**: Tailwind CSS + shadcn/ui
- **Estado**: Zustand + TanStack Query
- **Validação**: Zod + React Hook Form

## 📋 Pré-requisitos

- Node.js 18+ 
- Conta Neon (PostgreSQL)
- Conta Vercel (para deploy)

## 🔧 Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Database
DATABASE_URL="postgresql://username:password@host:port/database?sslmode=require"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="https://your-domain.vercel.app"

# Cron Job Secret
CRON_SECRET="your-cron-secret-here"
```

### 2. Configuração do Banco de Dados

1. Crie um projeto no [Neon](https://neon.tech)
2. Copie a string de conexão
3. Adicione ao `.env.local`
4. Execute as migrações:

```bash
npm run db:push
```

### 3. Inicialização do Sistema

Execute o script de inicialização para criar as configurações padrão:

```bash
npx tsx src/lib/init-system.ts
```

## 🚀 Deploy na Vercel

### 1. Preparar o Repositório

```bash
git init
git add .
git commit -m "Initial commit: InvestPro HYIP Platform"
git remote add origin https://github.com/yourusername/investpro.git
git push -u origin main
```

### 2. Configurar Vercel

1. Conecte seu repositório GitHub à Vercel
2. Configure as variáveis de ambiente no painel da Vercel
3. Deploy automático será iniciado

### 3. Configurar Cron Jobs

Para os lucros diários automáticos, configure um webhook:

1. Use serviços como [Cron-job.org](https://cron-job.org) ou [EasyCron](https://easycron.com)
2. Configure para executar diariamente à meia-noite (UTC)
3. URL: `https://your-domain.vercel.app/api/cron/daily-profits`
4. Headers: `Authorization: Bearer SEU_CRON_SECRET`

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── api/                    # APIs do sistema
│   │   ├── auth/              # Autenticação NextAuth
│   │   ├── plans/             # Planos de investimento
│   │   ├── investments/       # Investimentos
│   │   ├── transactions/      # Transações
│   │   ├── referrals/         # Sistema de referência
│   │   ├── deposits/          # Depósitos
│   │   ├── withdrawals/       # Saques
│   │   ├── admin/             # APIs administrativas
│   │   └── cron/              # Cron jobs
│   ├── admin/                 # Painel administrativo
│   ├── auth/                  # Páginas de autenticação
│   └── page.tsx              # Dashboard principal
├── components/
│   ├── ui/                    # Componentes shadcn/ui
│   ├── Dashboard.tsx          # Dashboard do investidor
│   ├── AuthPage.tsx           # Página de login/cadastro
│   └── providers.tsx          # Session provider
├── lib/
│   ├── auth.ts                # Configuração NextAuth
│   ├── db.ts                  # Cliente Prisma
│   └── init-system.ts         # Inicialização
└── types/
    └── next-auth.d.ts         # Tipos NextAuth
```

## 💡 Funcionalidades Principais

### Sistema de Investimento
- 4 planos pré-configurados (Starter, Professional, Business, Enterprise)
- Lucros diários automáticos baseados na % do plano
- Duração configurável por plano
- Investimentos expiram automaticamente

### Programa de Referência
- Sistema multinível com 5 níveis
- Percentuais configuráveis:
  - Nível 1: 10%
  - Nível 2: 5%
  - Nível 3: 3%
  - Nível 4: 2%
  - Nível 5: 1%
- Comissões geradas automaticamente nos lucros diários

### Sistema Financeiro
- Depósitos via criptomoedas
- Saques com aprovação administrativa
- Histórico completo de transações
- Saldo em tempo real

### Painel Administrativo
- Gerenciamento completo de usuários
- Configuração de planos e percentuais
- Aprovação manual de depósitos/saques
- Estatísticas gerais da plataforma

## 🔐 Segurança

- Autenticação com NextAuth.js
- Senhas hasheadas com bcryptjs
- Validação de dados com Zod
- Proteção CSRF automática
- Variáveis de ambiente seguras

## 🎨 Design

- Interface limpa e profissional
- Totalmente responsiva
- Sistema de cores claro e moderno
- Componentes acessíveis
- Animações sutis

## 📱 Responsividade

- Mobile-first design
- Breakpoints otimizados
- Touch-friendly interactions
- Navegação intuitiva

## 🚀 Performance

- Next.js 15 com App Router
- Build otimizado para produção
- Componentes server/client otimizados
- Banco de dados eficiente

## 📈 Escalabilidade

- Arquitetura modular
- Fácil adição de novos planos
- Sistema configurável
- API RESTful completa

## 🤝 Suporte

Este é um projeto educacional/demonstrativo. Para uso em produção, considere:

1. Implementar validações adicionais
2. Adicionar mais métodos de pagamento
3. Implementar sistema de tickets de suporte
4. Adicionar notificações por email
5. Implementar sistema de backup
6. Adicionar monitoramento e analytics

## 📄 Licença

MIT License - livre para uso educacional e comercial.

---

**Desenvolvido com Next.js 15 + TypeScript + Tailwind CSS**