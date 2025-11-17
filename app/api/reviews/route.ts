import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const reviewSchema = z.object({
  orderId: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: 'Não autenticado' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { orderId, rating, comment } = reviewSchema.parse(body)

    // Verificar se o pedido pertence ao usuário e está completo
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        product: true,
      }
    })

    if (!order || order.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Pedido não encontrado' },
        { status: 404 }
      )
    }

    if (order.status !== 'COMPLETED' && order.status !== 'ESCROW_HELD') {
      return NextResponse.json(
        { error: 'Só é possível avaliar pedidos completos' },
        { status: 400 }
      )
    }

    // Verificar se já existe review
    const existingReview = await prisma.review.findUnique({
      where: { orderId }
    })

    if (existingReview) {
      return NextResponse.json(
        { error: 'Você já avaliou este produto' },
        { status: 400 }
      )
    }

    // Criar review
    const review = await prisma.review.create({
      data: {
        orderId,
        productId: order.productId,
        userId: session.user.id,
        rating,
        comment,
      },
      include: {
        user: {
          select: {
            name: true,
            image: true,
          }
        }
      }
    })

    return NextResponse.json(
      { review, message: 'Avaliação enviada com sucesso!' },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.issues },
        { status: 400 }
      )
    }

    console.error('Erro ao criar review:', error)
    return NextResponse.json(
      { error: 'Erro ao enviar avaliação' },
      { status: 500 }
    )
  }
}
