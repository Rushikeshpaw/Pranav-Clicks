import { NextResponse } from 'next/server';
import { getQRCodeByToken, getClientUploads } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token');

  if (!token) {
    return NextResponse.json({ error: 'Token is required' }, { status: 400 });
  }

  try {
    const qrCodeData = getQRCodeByToken(token);

    if (!qrCodeData) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 404 });
    }

    // Check if token has expired
    if (new Date(qrCodeData.expires_at) < new Date()) {
      return NextResponse.json({ error: 'Token has expired' }, { status: 410 });
    }

    const uploads = getClientUploads(qrCodeData.client_id);

    return NextResponse.json({
      client: qrCodeData.client,
      uploads,
      expiresAt: qrCodeData.expires_at,
    });
  } catch (error) {
    console.error('Error fetching assets:', error);
    return NextResponse.json({ error: 'Failed to fetch assets' }, { status: 500 });
  }
}