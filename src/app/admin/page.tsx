'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Settings,
  Check,
  X,
  Eye,
  Edit,
  Trash2,
  Plus
} from 'lucide-react'
import { useSession } from 'next-auth/react'

export default function AdminDashboard() {
  const { data: session } = useSession()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalInvested: 0,
    totalWithdrawn: 0,
    pendingDeposits: 0,
    pendingWithdrawals: 0
  })

  const [users, setUsers] = useState([])
  const [plans, setPlans] = useState([])
  const [pendingDeposits, setPendingDeposits] = useState([])
  const [pendingWithdrawals, setPendingWithdrawals] = useState([])
  const [systemSettings, setSystemSettings] = useState({})

  useEffect(() => {
    // Fetch admin data
    fetchAdminData()
  }, [])

  const fetchAdminData = async () => {
    try {
      // Fetch stats
      const statsResponse = await fetch('/api/admin/stats')
      if (statsResponse.ok) {
        const data = await statsResponse.json()
        setStats(data)
      }

      // Fetch users
      const usersResponse = await fetch('/api/admin/users')
      if (usersResponse.ok) {
        const data = await usersResponse.json()
        setUsers(data)
      }

      // Fetch plans
      const plansResponse = await fetch('/api/plans')
      if (plansResponse.ok) {
        const data = await plansResponse.json()
        setPlans(data)
      }

      // Fetch pending deposits
      const depositsResponse = await fetch('/api/admin/deposits/pending')
      if (depositsResponse.ok) {
        const data = await depositsResponse.json()
        setPendingDeposits(data)
      }

      // Fetch pending withdrawals
      const withdrawalsResponse = await fetch('/api/admin/withdrawals/pending')
      if (withdrawalsResponse.ok) {
        const data = await withdrawalsResponse.json()
        setPendingWithdrawals(data)
      }

      // Fetch system settings
      const settingsResponse = await fetch('/api/admin/settings')
      if (settingsResponse.ok) {
        const data = await settingsResponse.json()
        setSystemSettings(data)
      }
    } catch (error) {
      console.error('Error fetching admin data:', error)
    }
  }

  const handleApproveDeposit = async (depositId: string) => {
    try {
      const response = await fetch(`/api/admin/deposits/${depositId}/approve`, {
        method: 'POST'
      })
      
      if (response.ok) {
        fetchAdminData()
      }
    } catch (error) {
      console.error('Error approving deposit:', error)
    }
  }

  const handleRejectDeposit = async (depositId: string) => {
    try {
      const response = await fetch(`/api/admin/deposits/${depositId}/reject`, {
        method: 'POST'
      })
      
      if (response.ok) {
        fetchAdminData()
      }
    } catch (error) {
      console.error('Error rejecting deposit:', error)
    }
  }

  const handleApproveWithdrawal = async (withdrawalId: string) => {
    try {
      const response = await fetch(`/api/admin/withdrawals/${withdrawalId}/approve`, {
        method: 'POST'
      })
      
      if (response.ok) {
        fetchAdminData()
      }
    } catch (error) {
      console.error('Error approving withdrawal:', error)
    }
  }

  const handleRejectWithdrawal = async (withdrawalId: string, reason: string) => {
    try {
      const response = await fetch(`/api/admin/withdrawals/${withdrawalId}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason })
      })
      
      if (response.ok) {
        fetchAdminData()
      }
    } catch (error) {
      console.error('Error rejecting withdrawal:', error)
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
                <Settings className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">Painel Administrativo</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline">Admin</Badge>
              <Button variant="outline" size="sm">
                Voltar ao Dashboard
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Usuários</CardTitle>
              <Users className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stats.totalUsers}</div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Investido</CardTitle>
              <DollarSign className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">${stats.totalInvested}</div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Sacado</CardTitle>
              <TrendingUp className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">${stats.totalWithdrawn}</div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Depósitos Pendentes</CardTitle>
              <DollarSign className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{stats.pendingDeposits}</div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Saques Pendentes</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.pendingWithdrawals}</div>
            </CardContent>
          </Card>
        </div>

        {/* Admin Tabs */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="users">Usuários</TabsTrigger>
            <TabsTrigger value="plans">Planos</TabsTrigger>
            <TabsTrigger value="deposits">Depósitos</TabsTrigger>
            <TabsTrigger value="withdrawals">Saques</TabsTrigger>
            <TabsTrigger value="settings">Configurações</TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Gerenciar Usuários</CardTitle>
                <CardDescription>Visualize e gerencie todos os usuários da plataforma</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Saldo</TableHead>
                      <TableHead>Total Investido</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user: any) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.name || 'N/A'}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>${user.balance}</TableCell>
                        <TableCell>${user.totalInvested}</TableCell>
                        <TableCell>
                          <Badge variant={user.active ? 'default' : 'secondary'}>
                            {user.active ? 'Ativo' : 'Inativo'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Plans Tab */}
          <TabsContent value="plans" className="space-y-6">
            <Card className="bg-white">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Planos de Investimento</CardTitle>
                  <CardDescription>Gerencie os planos disponíveis para investimento</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Novo Plano
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Criar Novo Plano</DialogTitle>
                      <DialogDescription>
                        Adicione um novo plano de investimento à plataforma
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input placeholder="Nome do Plano" />
                      <Input placeholder="Valor Mínimo" type="number" />
                      <Input placeholder="Valor Máximo" type="number" />
                      <Input placeholder="Lucro Diário (%)" type="number" step="0.1" />
                      <Input placeholder="Duração (dias)" type="number" />
                      <Textarea placeholder="Descrição" />
                      <Button className="w-full">Criar Plano</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {plans.map((plan: any) => (
                    <Card key={plan.id} className="border">
                      <CardHeader>
                        <CardTitle className="text-lg">{plan.name}</CardTitle>
                        <CardDescription>{plan.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>Min:</span>
                            <span>${plan.minAmount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Max:</span>
                            <span>${plan.maxAmount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Lucro Diário:</span>
                            <span>{plan.dailyProfit}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Duração:</span>
                            <span>{plan.duration} dias</span>
                          </div>
                          <div className="flex space-x-2 mt-4">
                            <Button variant="outline" size="sm" className="flex-1">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Deposits Tab */}
          <TabsContent value="deposits" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Depósitos Pendentes</CardTitle>
                <CardDescription>Analise e aprove os depósitos dos usuários</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingDeposits.map((deposit: any) => (
                    <div key={deposit.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{deposit.user.email}</p>
                        <p className="text-sm text-gray-600">
                          {deposit.amount} USD via {deposit.description}
                        </p>
                        <p className="text-xs text-gray-500">{deposit.createdAt}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          onClick={() => handleApproveDeposit(deposit.id)}
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Aprovar
                        </Button>
                        <Button 
                          onClick={() => handleRejectDeposit(deposit.id)}
                          variant="destructive" 
                          size="sm"
                        >
                          <X className="h-4 w-4 mr-2" />
                          Rejeitar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Withdrawals Tab */}
          <TabsContent value="withdrawals" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Saques Pendentes</CardTitle>
                <CardDescription>Analise e processe os pedidos de saque</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingWithdrawals.map((withdrawal: any) => (
                    <div key={withdrawal.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{withdrawal.user.email}</p>
                        <p className="text-sm text-gray-600">
                          {withdrawal.amount} USD para {withdrawal.address}
                        </p>
                        <p className="text-xs text-gray-500">{withdrawal.createdAt}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          onClick={() => handleApproveWithdrawal(withdrawal.id)}
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Aprovar
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="destructive" size="sm">
                              <X className="h-4 w-4 mr-2" />
                              Rejeitar
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Rejeitar Saque</DialogTitle>
                              <DialogDescription>
                                Informe o motivo da rejeição do saque
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <Textarea placeholder="Motivo da rejeição" />
                              <Button 
                                className="w-full"
                                onClick={() => handleRejectWithdrawal(withdrawal.id, 'Motivo informado')}
                              >
                                Confirmar Rejeição
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Configurações do Sistema</CardTitle>
                <CardDescription>Ajuste as configurações gerais da plataforma</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Depósito Mínimo
                    </label>
                    <Input type="number" defaultValue={systemSettings.minDepositAmount || 10} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Saque Mínimo
                    </label>
                    <Input type="number" defaultValue={systemSettings.minWithdrawalAmount || 20} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Taxa de Saque (%)
                    </label>
                    <Input type="number" step="0.1" defaultValue={systemSettings.withdrawalFee || 0} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Níveis de Referência
                    </label>
                    <Input type="number" defaultValue={systemSettings.referralLevels || 5} />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Percentuais de Referência</h3>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nível 1 (%)</label>
                      <Input type="number" step="0.1" defaultValue={systemSettings.referralLevel1Percentage || 10} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nível 2 (%)</label>
                      <Input type="number" step="0.1" defaultValue={systemSettings.referralLevel2Percentage || 5} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nível 3 (%)</label>
                      <Input type="number" step="0.1" defaultValue={systemSettings.referralLevel3Percentage || 3} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nível 4 (%)</label>
                      <Input type="number" step="0.1" defaultValue={systemSettings.referralLevel4Percentage || 2} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nível 5 (%)</label>
                      <Input type="number" step="0.1" defaultValue={systemSettings.referralLevel5Percentage || 1} />
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked={systemSettings.autoWithdrawal} />
                    <label className="text-sm font-medium text-gray-700">Saques Automáticos</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked={systemSettings.maintenanceMode} />
                    <label className="text-sm font-medium text-gray-700">Modo Manutenção</label>
                  </div>
                </div>

                <Button className="w-full">Salvar Configurações</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}