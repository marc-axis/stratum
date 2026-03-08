import { NextResponse } from 'next/server'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ error: 'Not implemented' }, { status: 501 })
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ error: 'Not implemented' }, { status: 501 })
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ error: 'Not implemented' }, { status: 501 })
}
