import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const sellerApplicationSchema = z.object({
  businessName: z.string().min(2).optional(),
  bio: z.string().min(10),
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

    // Verificar se já é vendedor
    const existingSeller = await prisma.seller.findUnique({
      where: { userId: session.user.id }
    })

    if (existingSeller) {
      return NextResponse.json(
        { error: 'Você já possui uma aplicação de vendedor' },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { businessName, bio } = sellerApplicationSchema.parse(body)

    // Criar aplicação de vendedor (status PENDING)
    const seller = await prisma.seller.create({
      data: {
        userId: session.user.id,
        businessName,
        bio,
        status: 'PENDING',
      }
    })

    return NextResponse.json(
      { seller, message: 'Aplicação enviada com sucesso! Aguarde aprovação.' },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.issues },
        { status: 400 }
      )
    }

    console.error('Erro ao aplicar como vendedor:', error)
    return NextResponse.json(
      { error: 'Erro ao processar aplicação' },
      { status: 500 }
    )
  }
}

// GET para verificar status da aplicação
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: 'Não autenticado' },
        { status: 401 }
      )
    }

    const seller = await prisma.seller.findUnique({
      where: { userId: session.user.id },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          }
        }
      }
    })

    if (!seller) {
      return NextResponse.json(
        { seller: null },
        { status: 200 }
      )
    }

    return NextResponse.json({ seller }, { status: 200 })
  } catch (error) {
    console.error('Erro ao buscar vendedor:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar informações' },
      { status: 500 }
    )
  }
}
