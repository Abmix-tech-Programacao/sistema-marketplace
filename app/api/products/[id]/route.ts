import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  try {
    const product = await prisma.product.findUnique({
      where: { id },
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
          include: {
            user: {
              select: {
                name: true,
                image: true,
              }
            }
          },
          orderBy: {
            createdAt: 'desc',
          }
        },
        _count: {
          select: {
            reviews: true,
          }
        }
      }
    })

    if (!product) {
      return NextResponse.json(
        { error: 'Produto não encontrado' },
        { status: 404 }
      )
    }

    // Calcular média de rating
    const avgRating = product.reviews.length > 0
      ? product.reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / product.reviews.length
      : 0

    const productWithRating = {
      ...product,
      averageRating: Number(avgRating.toFixed(1)),
      reviewCount: product._count.reviews,
    }

    return NextResponse.json({ product: productWithRating })
  } catch (error) {
    console.error('Erro ao buscar produto:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar produto' },
      { status: 500 }
    )
  }
}
