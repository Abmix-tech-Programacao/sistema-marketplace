import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const productSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  price: z.number().positive(),
  category: z.string().min(2),
  fileUrl: z.string().url().optional(),
  imageUrl: z.string().url().optional(),
})

// GET - Listar todos os produtos
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const sellerId = searchParams.get('sellerId')

    const where: any = { active: true }
    
    if (category) {
      where.category = category
    }
    
    if (sellerId) {
      where.sellerId = sellerId
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        seller: {
          include: {
            user: {
              select: {
                name: true,
                image: true,
              }
            }
          }
        },
        reviews: {
          select: {
            rating: true,
          }
        },
        _count: {
          select: {
            reviews: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc',
      }
    })

    // Calcular média de rating para cada produto
    const productsWithRating = products.map((product: any) => {
      const avgRating = product.reviews.length > 0
        ? product.reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / product.reviews.length
        : 0

      return {
        ...product,
        averageRating: Number(avgRating.toFixed(1)),
        reviewCount: product._count.reviews,
      }
    })

    return NextResponse.json({ products: productsWithRating })
  } catch (error) {
    console.error('Erro ao buscar produtos:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar produtos' },
      { status: 500 }
    )
  }
}

// POST - Criar novo produto (apenas vendedores aprovados)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: 'Não autenticado' },
        { status: 401 }
      )
    }

    // Verificar se é vendedor aprovado
    const seller = await prisma.seller.findUnique({
      where: { userId: session.user.id }
    })

    if (!seller || seller.status !== 'APPROVED') {
      return NextResponse.json(
        { error: 'Você precisa ser um vendedor aprovado' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const data = productSchema.parse(body)

    const product = await prisma.product.create({
      data: {
        ...data,
        sellerId: seller.id,
      },
      include: {
        seller: {
          include: {
            user: {
              select: {
                name: true,
              }
            }
          }
        }
      }
    })

    return NextResponse.json(
      { product, message: 'Produto criado com sucesso!' },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.issues },
        { status: 400 }
      )
    }

    console.error('Erro ao criar produto:', error)
    return NextResponse.json(
      { error: 'Erro ao criar produto' },
      { status: 500 }
    )
  }
}
