import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET - Listar todos os vendedores
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Não autorizado' },
        { status: 403 }
      )
    }

    const sellers = await prisma.seller.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ sellers })
  } catch (error) {
    console.error('Erro ao listar vendedores:', error)
    return NextResponse.json(
      { error: 'Erro ao listar vendedores' },
      { status: 500 }
    )
  }
}

// PATCH - Atualizar status do vendedor
export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Não autorizado' },
        { status: 403 }
      )
    }

    const { sellerId, status } = await request.json()

    if (!['PENDING', 'APPROVED', 'REJECTED'].includes(status)) {
      return NextResponse.json(
        { error: 'Status inválido' },
        { status: 400 }
      )
    }

    const seller = await prisma.seller.update({
      where: { id: sellerId },
      data: { status },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          }
        }
      }
    })

    return NextResponse.json({ seller, message: 'Status atualizado com sucesso' })
  } catch (error) {
    console.error('Erro ao atualizar vendedor:', error)
    return NextResponse.json(
      { error: 'Erro ao atualizar vendedor' },
      { status: 500 }
    )
  }
}
