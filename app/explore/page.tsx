'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface Product {
  id: string
  title: string
  description: string
  price: number
  category: string
  imageUrl?: string
  seller: {
    user: {
      name: string
    }
  }
  averageRating: number
  reviewCount: number
  sales: number
}

export default function ExplorePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = ['all', 'Marketing', 'Vendas', 'Produtividade', 'RPA', 'Chatbots']

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || [])
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400">Carregando automações...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Automações Profissionais</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Explore Automações
            </h1>
            <p className="text-xl text-blue-100">
              Encontre a automação perfeita para otimizar seu negócio
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="glass-effect border-b border-gray-800 sticky top-16 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-sm font-medium text-gray-400 mr-2">Categorias:</span>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                    : 'glass-effect text-gray-300 hover:text-white hover:border-blue-500/50'
                }`}
              >
                {category === 'all' ? 'Todas' : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <main className="flex-1 container mx-auto px-4 py-12">
        {filteredProducts.length === 0 ? (
          <div className="max-w-2xl mx-auto">
            <div className="glass-effect rounded-2xl p-12 text-center border-2 border-gray-800">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-3 text-white">Nenhuma automação disponível</h2>
              <p className="text-gray-400 mb-8">
                Seja o primeiro vendedor a listar uma automação nesta categoria!
              </p>
              <Link
                href="/seller/apply"
                className="inline-block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-xl hover:shadow-purple-500/30 transition-all hover:scale-105"
              >
                Tornar-se Vendedor
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'automação encontrada' : 'automações encontradas'}
                </h2>
                <p className="text-gray-400">
                  {selectedCategory === 'all' ? 'Todas as categorias' : `Categoria: ${selectedCategory}`}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="group glass-effect rounded-2xl overflow-hidden hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/20 transition-all hover:scale-105"
                >
                  <div className="h-48 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
                    <svg className="w-20 h-20 text-white opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2 flex-1">
                        {product.title}
                      </h3>
                      {product.sales > 0 && (
                        <span className="ml-2 bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap border border-green-500/30">
                          {product.sales} vendas
                        </span>
                      )}
                    </div>
                    
                    <p className="text-gray-400 mb-4 line-clamp-2 text-sm">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                      <div>
                        <div className="text-2xl font-bold gradient-text">
                          R$ {product.price.toFixed(2)}
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-xs text-gray-500">por</span>
                          <span className="text-xs font-medium text-gray-400">{product.seller.user.name}</span>
                        </div>
                      </div>
                      
                      {product.reviewCount > 0 && (
                        <div className="text-right">
                          <div className="flex items-center gap-1">
                            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                            <span className="font-semibold text-sm text-white">{product.averageRating}</span>
                          </div>
                          <div className="text-xs text-gray-500">
                            ({product.reviewCount} {product.reviewCount === 1 ? 'avaliação' : 'avaliações'})
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-4">
                      <span className="inline-block bg-blue-500/20 text-blue-400 text-xs font-medium px-3 py-1 rounded-full border border-blue-500/30">
                        {product.category}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}
