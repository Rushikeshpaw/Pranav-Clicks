import { NextResponse } from 'next/server';
import { createQRCode, getClientByCode, getPortfolioFileById } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import QRCode from 'qrcode';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { clientCode, fileId } = body;

    let clientId: number;

    // Get client ID from code
    if (clientCode) {
      const client = getClientByCode(clientCode);
      if (!client) {
        return NextResponse.json({ error: 'Invalid client code' }, { status: 401 });
      }
      clientId = client.id;
    } else {
      // Generate anonymous client if no code provided
      const { createClient } = await import('@/lib/db');
      const tempClient = createClient({
        name: 'Guest',
        email: null,
        phone: null,
        client_code: `GUEST-${uuidv4().slice(0, 8).toUpperCase()}`,
        event_date: null,
        event_type: null,
        package_type: null,
      });
      clientId = tempClient.id;
    }

    // Generate short token
    const token = uuidv4().slice(0, 12);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const assetUrl = `${baseUrl}/api/asset/${token}`;

    // Generate QR code
    const qrDataUrl = await QRCode.toDataURL(assetUrl, {
      width: 200,
      margin: 2,
      color: {
        dark: '#4A4039',
        light: '#FEFEFE',
      },
    });

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(); // 7 days

    const qrCode = createQRCode(clientId, token, fileId, qrDataUrl, expiresAt);

    return NextResponse.json({
      token,
      qr_url: qrDataUrl,
      asset_url: assetUrl,
      expires_at: expiresAt,
    });
  } catch (error) {
    console.error('Error generating QR:', error);
    return NextResponse.json({ error: 'Failed to generate QR code' }, { status: 500 });
  }
}