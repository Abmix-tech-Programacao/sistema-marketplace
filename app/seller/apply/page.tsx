'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'

export default function SellerApplyPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [existingSeller, setExistingSeller] = useState<any>(null)
  const [formData, setFormData] = useState({
    businessName: '',
    bio: '',
  })

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  useEffect(() => {
    if (session) {
      // Verificar se já tem aplicação
      fetch('/api/seller/apply')
        .then(res => res.json())
        .then(data => {
          if (data.seller) {
            setExistingSeller(data.seller)
          }
        })
    }
  }, [session])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/seller/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Erro ao enviar aplicação')
      }

      setSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-xl text-gray-400">Carregando...</div>
        </div>
      </div>
    )
  }

  if (existingSeller) {
    const statusText = {
      PENDING: 'Pendente',
      APPROVED: 'Aprovado',
      REJECTED: 'Rejeitado',
      SUSPENDED: 'Suspenso',
    }

    const statusColor = {
      PENDING: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      APPROVED: 'bg-green-500/20 text-green-300 border-green-500/30',
      REJECTED: 'bg-red-500/20 text-red-300 border-red-500/30',
      SUSPENDED: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
    }

    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
        <Header />

        <main className="container mx-auto px-4 py-16 max-w-2xl">
          <div className="glass-effect rounded-2xl shadow-2xl p-8 border-2 border-gray-800">
            <h1 className="text-3xl font-bold mb-6 text-white">Status da Aplicação</h1>
            
            <div className={`px-4 py-3 rounded-xl border ${statusColor[existingSeller.status as keyof typeof statusColor]}`}>
              <div className="flex items-center justify-between">
                <span className="font-semibold">Status:</span>
                <span className="text-lg">{statusText[existingSeller.status as keyof typeof statusText]}</span>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Nome do Negócio
                </label>
                <p className="text-white">{existingSeller.businessName || 'Não informado'}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Bio
                </label>
                <p className="text-white">{existingSeller.bio}</p>
              </div>
            </div>

            {existingSeller.status === 'APPROVED' && (
              <div className="mt-8">
                <Link
                  href="/dashboard"
                  className="block w-full text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-105"
                >
                  Ir para Dashboard
                </Link>
              </div>
            )}

            {existingSeller.status === 'PENDING' && (
              <div className="mt-6 bg-blue-500/20 border border-blue-500/30 text-blue-300 px-4 py-3 rounded-xl">
                Sua aplicação está em análise. Você receberá um email quando for aprovada.
              </div>
            )}
          </div>
        </main>
      </div>
    )
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full glass-effect rounded-2xl shadow-2xl p-8 text-center border-2 border-gray-800">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold mb-4 text-white">Aplicação Enviada!</h2>
          <p className="text-gray-400 mb-6">
            Sua aplicação para ser vendedor foi enviada com sucesso. 
            Aguarde a aprovação manual do administrador.
          </p>
          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all hover:scale-105"
          >
            Voltar para Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      <Header />

      <main className="container mx-auto px-4 py-16 max-w-2xl">
        <div className="glass-effect rounded-2xl shadow-2xl p-8 border-2 border-gray-800">
          <h1 className="text-3xl font-bold mb-2 text-white">Tornar-se Vendedor</h1>
          <p className="text-gray-400 mb-8">
            Preencha o formulário abaixo para aplicar como vendedor. Sua aplicação será revisada manualmente.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-500/20 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="businessName" className="block text-sm font-medium text-gray-300 mb-2">
                Nome do Negócio (opcional)
              </label>
              <input
                id="businessName"
                type="text"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-white placeholder-gray-500"
                placeholder="Minha Empresa de Automações"
              />
            </div>

            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-gray-300 mb-2">
                Bio / Descrição *
              </label>
              <textarea
                id="bio"
                required
                minLength={10}
                rows={5}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-white placeholder-gray-500"
                placeholder="Conte sobre você, sua experiência com automações e por que quer vender na plataforma... (mínimo 10 caracteres)"
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.bio.length} caracteres
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105"
            >
              {loading ? 'Enviando...' : 'Enviar Aplicação'}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
