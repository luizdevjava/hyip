'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight,
  Copy,
  ExternalLink,
  History,
  Gift,
  Settings,
  LogOut
} from 'lucide-react'
import { useSession, signOut } from 'next-auth/react'

export default function Dashboard() {
  const { data: session } = useSession()
  const [userStats, setUserStats] = useState({
    balance: 1250.00,
    totalInvested: 5000.00,
    totalEarned: 1875.00,
    referralEarnings: 125.00,
    activeInvestments: 3,
    referrals: 12
  })

  const [transactions] = useState([
    { id: 1, type: 'deposit', amount: 1000, date: '2024-01-15', status: 'completed' },
    { id: 2, type: 'profit', amount: 50, date: '2024-01-14', status: 'completed' },
    { id: 3, type: 'withdrawal', amount: 200, date: '2024-01-13', status: 'completed' },
    { id: 4, type: 'referral', amount: 25, date: '2024-01-12', status: 'completed' },
  ])

  const [investmentPlans] = useState([
    { id: 1, name: 'Starter', minAmount: 100, maxAmount: 1000, dailyProfit: 1.5, duration: 30 },
    { id: 2, name: 'Professional', minAmount: 1000, maxAmount: 5000, dailyProfit: 2.5, duration: 45 },
    { id: 3, name: 'Business', minAmount: 5000, maxAmount: 25000, dailyProfit: 3.5, duration: 60 },
    { id: 4, name: 'Enterprise', minAmount: 25000, maxAmount: 100000, dailyProfit: 4.5, duration: 90 },
  ])

  const [activeInvestments] = useState([
    { id: 1, plan: 'Professional', amount: 2000, dailyProfit: 2.5, earned: 150, progress: 25 },
    { id: 2, plan: 'Starter', amount: 500, dailyProfit: 1.5, earned: 45, progress: 60 },
    { id: 3, plan: 'Business', amount: 5000, dailyProfit: 3.5, earned: 280, progress: 15 },
  ])

  const [referrals] = useState([
    { id: 1, name: 'João Silva', email: 'joao@email.com', joinedAt: '2024-01-10', totalInvested: 1500 },
    { id: 2, name: 'Maria Santos', email: 'maria@email.com', joinedAt: '2024-01-08', totalInvested: 800 },
    { id: 3, name: 'Pedro Costa', email: 'pedro@email.com', joinedAt: '2024-01-05', totalInvested: 2200 },
  ])

  const copyReferralLink = () => {
    if (typeof window !== 'undefined') {
      const link = `${window.location.origin}?ref=${session?.user?.id}`
      navigator.clipboard.writeText(link)
      alert('Link de referência copiado!')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">InvestPro</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
              <Button variant="ghost" size="sm" onClick={() => signOut()}>
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bem-vindo, {session?.user?.name || 'Investidor'}!
          </h1>
          <p className="text-gray-600">Acompanhe seus investimentos e lucros em tempo real</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Saldo Total</CardTitle>
              <Wallet className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                ${userStats.balance.toFixed(2)}
              </div>
              <p className="text-xs text-gray-600 mt-1">Disível para saque</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Investido</CardTitle>
              <DollarSign className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                ${userStats.totalInvested.toFixed(2)}
              </div>
              <p className="text-xs text-gray-600 mt-1">Em investimentos ativos</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Recebido</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ${userStats.totalEarned.toFixed(2)}
              </div>
              <p className="text-xs text-gray-600 mt-1">Lucros acumulados</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Indicações</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {userStats.referrals}
              </div>
              <p className="text-xs text-gray-600 mt-1">
                ${userStats.referralEarnings.toFixed(2)} em comissões
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="investments">Investimentos</TabsTrigger>
            <TabsTrigger value="transactions">Transações</TabsTrigger>
            <TabsTrigger value="referrals">Indicações</TabsTrigger>
            <TabsTrigger value="deposit">Depositar</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Investments */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Investimentos Ativos</CardTitle>
                  <CardDescription>Seus investimentos em andamento</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {activeInvestments.map((investment) => (
                    <div key={investment.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{investment.plan}</span>
                        <Badge variant="secondary">{investment.dailyProfit}% ao dia</Badge>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Investido: ${investment.amount}</span>
                        <span>Recebido: ${investment.earned}</span>
                      </div>
                      <Progress value={investment.progress} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Transactions */}
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Transações Recentes</CardTitle>
                  <CardDescription>Últimas movimentações</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {transactions.slice(0, 5).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${
                          transaction.type === 'deposit' ? 'bg-green-100' :
                          transaction.type === 'withdrawal' ? 'bg-red-100' :
                          transaction.type === 'profit' ? 'bg-blue-100' : 'bg-purple-100'
                        }`}>
                          {transaction.type === 'deposit' ? <ArrowDownRight className="h-4 w-4 text-green-600" /> :
                           transaction.type === 'withdrawal' ? <ArrowUpRight className="h-4 w-4 text-red-600" /> :
                           transaction.type === 'profit' ? <TrendingUp className="h-4 w-4 text-blue-600" /> :
                           <Gift className="h-4 w-4 text-purple-600" />}
                        </div>
                        <div>
                          <p className="font-medium capitalize">{transaction.type}</p>
                          <p className="text-sm text-gray-600">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${
                          transaction.type === 'deposit' || transaction.type === 'profit' || transaction.type === 'referral' 
                            ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'deposit' || transaction.type === 'profit' || transaction.type === 'referral' ? '+' : '-'}
                          ${transaction.amount}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Investments Tab */}
          <TabsContent value="investments" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Planos de Investimento</CardTitle>
                <CardDescription>Escolha o plano ideal para você</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {investmentPlans.map((plan) => (
                    <Card key={plan.id} className="border-2 border-gray-200 hover:border-blue-500 transition-colors">
                      <CardHeader>
                        <CardTitle className="text-lg">{plan.name}</CardTitle>
                        <CardDescription>
                          {plan.dailyProfit}% ao dia por {plan.duration} dias
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Min:</span>
                            <span className="font-medium">${plan.minAmount}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Max:</span>
                            <span className="font-medium">${plan.maxAmount}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Retorno:</span>
                            <span className="font-medium text-green-600">
                              {((plan.dailyProfit * plan.duration) / 100).toFixed(1)}x
                            </span>
                          </div>
                          <Button className="w-full mt-4" variant="outline">
                            Investir Agora
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Histórico de Transações</CardTitle>
                <CardDescription>Todas as suas movimentações</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-full ${
                          transaction.type === 'deposit' ? 'bg-green-100' :
                          transaction.type === 'withdrawal' ? 'bg-red-100' :
                          transaction.type === 'profit' ? 'bg-blue-100' : 'bg-purple-100'
                        }`}>
                          {transaction.type === 'deposit' ? <ArrowDownRight className="h-4 w-4 text-green-600" /> :
                           transaction.type === 'withdrawal' ? <ArrowUpRight className="h-4 w-4 text-red-600" /> :
                           transaction.type === 'profit' ? <TrendingUp className="h-4 w-4 text-blue-600" /> :
                           <Gift className="h-4 w-4 text-purple-600" />}
                        </div>
                        <div>
                          <p className="font-medium capitalize">{transaction.type}</p>
                          <p className="text-sm text-gray-600">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium text-lg ${
                          transaction.type === 'deposit' || transaction.type === 'profit' || transaction.type === 'referral' 
                            ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'deposit' || transaction.type === 'profit' || transaction.type === 'referral' ? '+' : '-'}
                          ${transaction.amount}
                        </p>
                        <Badge variant="outline">
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Programa de Indicação</CardTitle>
                <CardDescription>Ganhe comissões sobre os lucros de seus indicados</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Referral Link */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Seu Link de Indicação</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {typeof window !== 'undefined' ? `${window.location.origin}?ref=${session?.user?.id}` : 'Carregando...'}
                      </p>
                    </div>
                    <Button onClick={copyReferralLink} variant="outline" size="sm">
                      <Copy className="h-4 w-4 mr-2" />
                      Copiar
                    </Button>
                  </div>
                </div>

                {/* Referral Levels */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium">Nível 1</p>
                    <p className="text-2xl font-bold text-blue-600">10%</p>
                    <p className="text-sm text-gray-600">Diretos</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium">Nível 2</p>
                    <p className="text-2xl font-bold text-blue-600">5%</p>
                    <p className="text-sm text-gray-600">Indiretos</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium">Nível 3</p>
                    <p className="text-2xl font-bold text-blue-600">3%</p>
                    <p className="text-sm text-gray-600">Indiretos</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium">Nível 4</p>
                    <p className="text-2xl font-bold text-blue-600">2%</p>
                    <p className="text-sm text-gray-600">Indiretos</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="font-medium">Nível 5</p>
                    <p className="text-2xl font-bold text-blue-600">1%</p>
                    <p className="text-sm text-gray-600">Indiretos</p>
                  </div>
                </div>

                {/* Referrals List */}
                <div>
                  <h3 className="font-medium mb-4">Seus Indicados</h3>
                  <div className="space-y-3">
                    {referrals.map((referral) => (
                      <div key={referral.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{referral.name}</p>
                          <p className="text-sm text-gray-600">{referral.email}</p>
                          <p className="text-xs text-gray-500">Entrou em {referral.joinedAt}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${referral.totalInvested}</p>
                          <p className="text-sm text-gray-600">Investido</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Deposit Tab */}
          <TabsContent value="deposit" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Depositar Fundos</CardTitle>
                <CardDescription>Adicione fundos à sua conta para começar a investir</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Valor do Depósito
                    </label>
                    <Input type="number" placeholder="0.00" min="10" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Método de Pagamento
                    </label>
                    <select className="w-full p-2 border rounded-md">
                      <option>Bitcoin</option>
                      <option>Ethereum</option>
                      <option>USDT (TRC20)</option>
                      <option>USDT (ERC20)</option>
                    </select>
                  </div>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Informações Importantes</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Depósito mínimo: $10</li>
                    <li>• Depósitos são processados automaticamente</li>
                    <li>• Tempo de confirmação: 10-30 minutos</li>
                    <li>• Taxa de rede: 0.0001 BTC</li>
                  </ul>
                </div>

                <Button className="w-full" size="lg">
                  Gerar Endereço de Depósito
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}