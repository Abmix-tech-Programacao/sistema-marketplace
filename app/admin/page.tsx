'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

type Seller = {
  id: string
  businessName: string
  bio: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  createdAt: string
  user: {
    id: string
    name: string
    email: string
  }
}

export default function AdminPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [sellers, setSellers] = useState<Seller[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    if (status === 'loading') return

    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    if (status === 'authenticated' && session?.user?.role !== 'ADMIN') {
      console.log('User role:', session?.user?.role)
      router.push('/dashboard')
      return
    }

    if (status === 'authenticated' && session?.user?.role === 'ADMIN') {
      fetchSellers()
    }
  }, [session, status, router])

  const fetchSellers = async () => {
    try {
      const res = await fetch('/api/admin/sellers')
      const data = await res.json()
      setSellers(data.sellers || [])
    } catch (error) {
      console.error('Erro ao carregar vendedores:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateSellerStatus = async (sellerId: string, newStatus: string) => {
    setUpdating(sellerId)
    try {
      const res = await fetch('/api/admin/sellers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sellerId, status: newStatus })
      })

      if (res.ok) {
        await fetchSellers()
      } else {
        alert('Erro ao atualizar status')
      }
    } catch (error) {
      console.error('Erro ao atualizar:', error)
      alert('Erro ao atualizar status')
    } finally {
      setUpdating(null)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    )
  }

  const pendingSellers = sellers.filter(s => s.status === 'PENDING')
  const approvedSellers = sellers.filter(s => s.status === 'APPROVED')
  const rejectedSellers = sellers.filter(s => s.status === 'REJECTED')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Painel Administrativo</h1>
          <p className="text-gray-600">Gerencie vendedores e aplicações</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-600 font-semibold mb-1">Pendentes</p>
                <p className="text-3xl font-bold text-yellow-700">{pendingSellers.length}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-200 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 font-semibold mb-1">Aprovados</p>
                <p className="text-3xl font-bold text-green-700">{approvedSellers.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-200 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-600 font-semibold mb-1">Rejeitados</p>
                <p className="text-3xl font-bold text-red-700">{rejectedSellers.length}</p>
              </div>
              <div className="w-12 h-12 bg-red-200 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Pendentes */}
        {pendingSellers.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
              Aplicações Pendentes
            </h2>
            <div className="space-y-4">
              {pendingSellers.map((seller) => (
                <SellerCard
                  key={seller.id}
                  seller={seller}
                  updating={updating}
                  onUpdateStatus={updateSellerStatus}
                />
              ))}
            </div>
          </div>
        )}

        {/* Aprovados */}
        {approvedSellers.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Vendedores Aprovados</h2>
            <div className="space-y-4">
              {approvedSellers.map((seller) => (
                <SellerCard
                  key={seller.id}
                  seller={seller}
                  updating={updating}
                  onUpdateStatus={updateSellerStatus}
                />
              ))}
            </div>
          </div>
        )}

        {/* Rejeitados */}
        {rejectedSellers.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Vendedores Rejeitados</h2>
            <div className="space-y-4">
              {rejectedSellers.map((seller) => (
                <SellerCard
                  key={seller.id}
                  seller={seller}
                  updating={updating}
                  onUpdateStatus={updateSellerStatus}
                />
              ))}
            </div>
          </div>
        )}

        {sellers.length === 0 && !loading && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-gray-600 text-lg">Nenhuma aplicação de vendedor ainda</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}

function SellerCard({ 
  seller, 
  updating, 
  onUpdateStatus 
}: { 
  seller: Seller
  updating: string | null
  onUpdateStatus: (id: string, status: string) => void
}) {
  const statusColors = {
    PENDING: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    APPROVED: 'bg-green-50 border-green-200 text-green-800',
    REJECTED: 'bg-red-50 border-red-200 text-red-800'
  }

  const statusLabels = {
    PENDING: 'Pendente',
    APPROVED: 'Aprovado',
    REJECTED: 'Rejeitado'
  }

  return (
    <div className="bg-white rounded-2xl border-2 border-gray-100 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-gray-900">{seller.businessName}</h3>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${statusColors[seller.status]}`}>
              {statusLabels[seller.status]}
            </span>
          </div>
          <div className="space-y-1 text-sm text-gray-600">
            <p><strong>Responsável:</strong> {seller.user.name}</p>
            <p><strong>Email:</strong> {seller.user.email}</p>
            <p><strong>Data da aplicação:</strong> {new Date(seller.createdAt).toLocaleDateString('pt-BR')}</p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Bio:</p>
        <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{seller.bio}</p>
      </div>

      <div className="flex gap-3">
        {seller.status !== 'APPROVED' && (
          <button
            onClick={() => onUpdateStatus(seller.id, 'APPROVED')}
            disabled={updating === seller.id}
            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {updating === seller.id ? 'Processando...' : '✓ Aprovar'}
          </button>
        )}
        
        {seller.status !== 'REJECTED' && (
          <button
            onClick={() => onUpdateStatus(seller.id, 'REJECTED')}
            disabled={updating === seller.id}
            className="flex-1 bg-red-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {updating === seller.id ? 'Processando...' : '✗ Rejeitar'}
          </button>
        )}

        {seller.status !== 'PENDING' && (
          <button
            onClick={() => onUpdateStatus(seller.id, 'PENDING')}
            disabled={updating === seller.id}
            className="flex-1 bg-yellow-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {updating === seller.id ? 'Processando...' : '⟲ Voltar para Pendente'}
          </button>
        )}
      </div>
    </div>
  )
}
