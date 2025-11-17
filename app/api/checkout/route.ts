import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2025-10-29.clover',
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

    const { productId } = await request.json()

    // Buscar produto e vendedor
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        seller: true,
      }
    })

    if (!product || !product.active) {
      return NextResponse.json(
        { error: 'Produto não encontrado' },
        { status: 404 }
      )
    }

    // Calcular valores
    const amount = product.price
    const commission = amount * product.seller.commission
    const sellerAmount = amount - commission

    // Criar pedido no banco
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        productId: product.id,
        status: 'PENDING_PAYMENT',
        amount,
        commission,
        sellerAmount,
      }
    })

    // Criar Payment Intent no Stripe
    // NOTA: Para escrow real, você precisaria usar Stripe Connect
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Stripe usa centavos
      currency: 'brl',
      metadata: {
        orderId: order.id,
        productId: product.id,
        sellerId: product.seller.id,
      },
      // Para escrow, adicione: transfer_data com destination (conta do vendedor)
    })

    // Criar registro de pagamento
    await prisma.payment.create({
      data: {
        orderId: order.id,
        sellerId: product.seller.id,
        stripePaymentId: paymentIntent.id,
        status: 'PENDING',
        amount,
        platformFee: commission,
        sellerAmount,
      }
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      orderId: order.id,
    })
  } catch (error) {
    console.error('Erro ao criar checkout:', error)
    return NextResponse.json(
      { error: 'Erro ao processar checkout' },
      { status: 500 }
    )
  }
}
