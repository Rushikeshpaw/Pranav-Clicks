import { NextResponse } from 'next/server';
import { getQRCodeByToken, getPortfolioFileById, getClientUploads } from '@/lib/db';
import path from 'path';
import fs from 'fs';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;

  try {
    const qrCodeData = getQRCodeByToken(token);

    if (!qrCodeData) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 404 });
    }

    // Check if token has expired
    if (new Date(qrCodeData.expires_at) < new Date()) {
      return NextResponse.json({ error: 'Token has expired' }, { status: 410 });
    }

    // Get file if specified
    if (qrCodeData.file_id) {
      const portfolioFile = getPortfolioFileById(qrCodeData.file_id);
      if (portfolioFile) {
        // In production, generate signed URL with expiry
        return NextResponse.json({
          client: qrCodeData.client,
          file: portfolioFile,
          signed_url: `/portfolio/${portfolioFile.file_name}?token=${token}`,
          expires_at: qrCodeData.expires_at,
        });
      }
    }

    // Return client uploads if no specific file
    const uploads = getClientUploads(qrCodeData.client_id);

    return NextResponse.json({
      client: qrCodeData.client,
      uploads,
      expires_at: qrCodeData.expires_at,
    });
  } catch (error) {
    console.error('Error fetching asset:', error);
    return NextResponse.json({ error: 'Failed to fetch asset' }, { status: 500 });
  }
}