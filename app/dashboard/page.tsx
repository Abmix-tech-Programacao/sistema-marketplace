'use client'

import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Componente de animação de fundo
function AutomationBackground({ darkMode = false }: { darkMode?: boolean }) {
  const lineColor = darkMode ? '#60A5FA' : '#3B82F6' // blue-400 for dark, blue-600 for light
  const node1Color = darkMode ? '#60A5FA' : '#3B82F6'
  const node2Color = darkMode ? '#A78BFA' : '#8B5CF6'
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Grid de fundo */}
      <div 
        className={darkMode ? "absolute inset-0 opacity-10" : "absolute inset-0 opacity-[0.15]"}
        style={{
          backgroundImage: darkMode 
            ? `linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`
            : `linear-gradient(to right, rgba(59, 130, 246, 0.15) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(59, 130, 246, 0.15) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      ></div>
      
      {/* Nodes animados */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`line-gradient-${darkMode ? 'dark' : 'light'}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: lineColor, stopOpacity: 0 }} />
            <stop offset="50%" style={{ stopColor: lineColor, stopOpacity: darkMode ? 0.6 : 0.4 }} />
            <stop offset="100%" style={{ stopColor: node2Color, stopOpacity: 0 }} />
          </linearGradient>
          
          <filter id={`glow-${darkMode ? 'dark' : 'light'}`}>
            <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Linhas conectando nodes */}
        <g>
          <line x1="10%" y1="20%" x2="30%" y2="40%" stroke={`url(#line-gradient-${darkMode ? 'dark' : 'light'})`} strokeWidth="3" opacity={darkMode ? 0.7 : 0.5}>
            <animate attributeName="stroke-dasharray" values="0 200; 200 0; 0 200" dur="4s" repeatCount="indefinite" />
          </line>
          <line x1="30%" y1="40%" x2="60%" y2="30%" stroke={`url(#line-gradient-${darkMode ? 'dark' : 'light'})`} strokeWidth="3" opacity={darkMode ? 0.7 : 0.5}>
            <animate attributeName="stroke-dasharray" values="0 200; 200 0; 0 200" dur="5s" repeatCount="indefinite" />
          </line>
          <line x1="60%" y1="30%" x2="80%" y2="60%" stroke={`url(#line-gradient-${darkMode ? 'dark' : 'light'})`} strokeWidth="3" opacity={darkMode ? 0.7 : 0.5}>
            <animate attributeName="stroke-dasharray" values="0 200; 200 0; 0 200" dur="6s" repeatCount="indefinite" />
          </line>
          <line x1="20%" y1="70%" x2="50%" y2="80%" stroke={`url(#line-gradient-${darkMode ? 'dark' : 'light'})`} strokeWidth="3" opacity={darkMode ? 0.7 : 0.5}>
            <animate attributeName="stroke-dasharray" values="0 200; 200 0; 0 200" dur="4.5s" repeatCount="indefinite" />
          </line>
          <line x1="50%" y1="80%" x2="85%" y2="75%" stroke={`url(#line-gradient-${darkMode ? 'dark' : 'light'})`} strokeWidth="3" opacity={darkMode ? 0.7 : 0.5}>
            <animate attributeName="stroke-dasharray" values="0 200; 200 0; 0 200" dur="5.5s" repeatCount="indefinite" />
          </line>
        </g>

        {/* Nodes pulsantes */}
        <g>
          {/* Node 1 */}
          <circle cx="10%" cy="20%" r="6" fill={node1Color} opacity={darkMode ? 0.9 : 0.7} filter={`url(#glow-${darkMode ? 'dark' : 'light'})`}>
            <animate attributeName="r" values="6;10;6" dur="3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values={darkMode ? "0.7;1;0.7" : "0.5;0.9;0.5"} dur="3s" repeatCount="indefinite" />
          </circle>
          
          {/* Node 2 */}
          <circle cx="30%" cy="40%" r="8" fill={node2Color} opacity={darkMode ? 0.9 : 0.7} filter={`url(#glow-${darkMode ? 'dark' : 'light'})`}>
            <animate attributeName="r" values="8;12;8" dur="4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values={darkMode ? "0.7;1;0.7" : "0.5;0.9;0.5"} dur="4s" repeatCount="indefinite" />
          </circle>
          
          {/* Node 3 */}
          <circle cx="60%" cy="30%" r="6" fill={node1Color} opacity={darkMode ? 0.9 : 0.7} filter={`url(#glow-${darkMode ? 'dark' : 'light'})`}>
            <animate attributeName="r" values="6;10;6" dur="3.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values={darkMode ? "0.7;1;0.7" : "0.5;0.9;0.5"} dur="3.5s" repeatCount="indefinite" />
          </circle>
          
          {/* Node 4 */}
          <circle cx="80%" cy="60%" r="8" fill={node2Color} opacity={darkMode ? 0.9 : 0.7} filter={`url(#glow-${darkMode ? 'dark' : 'light'})`}>
            <animate attributeName="r" values="8;12;8" dur="4.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values={darkMode ? "0.7;1;0.7" : "0.5;0.9;0.5"} dur="4.5s" repeatCount="indefinite" />
          </circle>
          
          {/* Node 5 */}
          <circle cx="20%" cy="70%" r="6" fill={node1Color} opacity={darkMode ? 0.9 : 0.7} filter={`url(#glow-${darkMode ? 'dark' : 'light'})`}>
            <animate attributeName="r" values="6;10;6" dur="3.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values={darkMode ? "0.7;1;0.7" : "0.5;0.9;0.5"} dur="3.8s" repeatCount="indefinite" />
          </circle>
          
          {/* Node 6 */}
          <circle cx="50%" cy="80%" r="8" fill={node2Color} opacity={darkMode ? 0.9 : 0.7} filter={`url(#glow-${darkMode ? 'dark' : 'light'})`}>
            <animate attributeName="r" values="8;12;8" dur="4.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values={darkMode ? "0.7;1;0.7" : "0.5;0.9;0.5"} dur="4.2s" repeatCount="indefinite" />
          </circle>
          
          {/* Node 7 */}
          <circle cx="85%" cy="75%" r="6" fill={node1Color} opacity={darkMode ? 0.9 : 0.7} filter={`url(#glow-${darkMode ? 'dark' : 'light'})`}>
            <animate attributeName="r" values="6;10;6" dur="3.3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values={darkMode ? "0.7;1;0.7" : "0.5;0.9;0.5"} dur="3.3s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Partículas flutuantes */}
        <g opacity={darkMode ? 0.5 : 0.3}>
          <circle cx="15%" cy="15%" r="4" fill={node1Color}>
            <animateTransform attributeName="transform" type="translate" values="0,0; 10,20; 0,0" dur="8s" repeatCount="indefinite" />
          </circle>
          <circle cx="45%" cy="25%" r="3" fill={node2Color}>
            <animateTransform attributeName="transform" type="translate" values="0,0; -15,25; 0,0" dur="10s" repeatCount="indefinite" />
          </circle>
          <circle cx="75%" cy="35%" r="4" fill={node1Color}>
            <animateTransform attributeName="transform" type="translate" values="0,0; 20,-10; 0,0" dur="9s" repeatCount="indefinite" />
          </circle>
          <circle cx="25%" cy="85%" r="3" fill={node2Color}>
            <animateTransform attributeName="transform" type="translate" values="0,0; -10,-20; 0,0" dur="11s" repeatCount="indefinite" />
          </circle>
          <circle cx="90%" cy="45%" r="4" fill={node1Color}>
            <animateTransform attributeName="transform" type="translate" values="0,0; -20,15; 0,0" dur="7s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>

      {/* Gradiente overlay */}
      <div className={darkMode 
        ? "absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-blue-900/40"
        : "absolute inset-0 bg-gradient-to-b from-transparent via-white/60 to-white"
      }></div>
    </div>
  )
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [seller, setSeller] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    // Redirecionar ADMIN para /admin
    if (status === 'authenticated' && session?.user?.role === 'ADMIN') {
      router.push('/admin')
      return
    }
  }, [status, session, router])

  useEffect(() => {
    if (session) {
      fetch('/api/seller/apply')
        .then(res => res.json())
        .then(data => {
          setSeller(data.seller)
          setLoading(false)
        })
    }
  }, [session])

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Header />
        <div className="flex-1 flex items-center justify-center relative">
          <AutomationBackground />
          <div className="text-center relative z-10">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Carregando dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />

      {/* Hero Section com animação */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 text-white py-12">
        <AutomationBackground darkMode={true} />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Olá, {session?.user?.name}! 👋
              </h1>
              <p className="text-blue-100 text-lg">
                Bem-vindo ao seu painel de controle
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                  {session?.user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-4 py-8 relative">
        {/* Animação de fundo na área principal */}
        <div className="fixed inset-0 z-0">
          <AutomationBackground darkMode={false} />
        </div>
        
        <div className="relative z-10">
        {!seller ? (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-30 -z-10"></div>
              
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Torne-se um Vendedor
              </h2>
              <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto">
                Você ainda não é um vendedor. Aplique agora para começar a vender suas automações e ganhar dinheiro!
              </p>
              <Link
                href="/seller/apply"
                className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:scale-105 transition-all"
              >
                Aplicar como Vendedor
              </Link>
            </div>
          </div>
        ) : seller.status === 'PENDING' ? (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="bg-yellow-50 border-l-4 border-yellow-500 px-6 py-4 rounded-lg mb-6 flex items-start gap-4">
                <svg className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="font-semibold text-yellow-800 mb-1">Aplicação em Análise</h3>
                  <p className="text-yellow-700 text-sm">
                    Sua aplicação está em análise. Aguarde a aprovação do administrador. Você receberá um email quando for aprovada.
                  </p>
                </div>
              </div>
              <Link
                href="/seller/apply"
                className="inline-block text-blue-600 hover:underline font-medium"
              >
                Ver detalhes da aplicação →
              </Link>
            </div>
          </div>
        ) : seller.status === 'APPROVED' ? (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">R$ 0,00</div>
                  <div className="text-sm text-gray-600">Saldo Disponível</div>
                </div>
              </div>

              <div className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">0</div>
                  <div className="text-sm text-gray-600">Vendas Realizadas</div>
                </div>
              </div>

              <div className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">0</div>
                  <div className="text-sm text-gray-600">Produtos Ativos</div>
                </div>
              </div>
            </div>

            {/* Products Section */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Minhas Automações</h2>
                    <p className="text-gray-600 mt-1">Gerencie seus produtos e acompanhe o desempenho</p>
                  </div>
                  <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Novo Produto
                  </button>
                </div>
              </div>
              
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum produto cadastrado</h3>
                <p className="text-gray-600 mb-6">
                  Comece a vender suas automações criando seu primeiro produto!
                </p>
                <button className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Criar Primeiro Produto
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Link
                href="/explore"
                className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                      Explorar Marketplace
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Veja as automações disponíveis para compra
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>

              <div className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:border-purple-200 hover:shadow-xl transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      Minhas Compras
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Em breve: histórico de pedidos
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="bg-red-50 border-l-4 border-red-500 px-6 py-4 rounded-lg flex items-start gap-4">
                <svg className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="font-semibold text-red-800 mb-1">Aplicação {seller.status === 'REJECTED' ? 'Rejeitada' : 'Suspensa'}</h3>
                  <p className="text-red-700 text-sm">
                    Sua aplicação foi {seller.status === 'REJECTED' ? 'rejeitada' : 'suspensa'}.
                    Entre em contato com o suporte para mais informações.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
