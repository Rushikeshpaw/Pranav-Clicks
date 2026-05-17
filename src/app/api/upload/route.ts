import { NextResponse } from 'next/server';
import { getClientByCode, createClientUpload, createPortfolioFile, getAllSettings } from '@/lib/db';
import path from 'path';
import fs from 'fs';
import { writeFile } from 'fs/promises';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const clientCode = formData.get('clientCode') as string;
    const file = formData.get('file') as File;

    // Verify client
    let clientId: number;
    if (clientCode) {
      const client = getClientByCode(clientCode);
      if (!client) {
        return NextResponse.json({ error: 'Invalid client code' }, { status: 401 });
      }
      clientId = client.id;
    } else {
      // Check for admin key
      const adminKey = formData.get('adminKey') as string;
      if (adminKey !== process.env.ADMIN_UPLOAD_KEY) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      clientId = 0; // Admin upload
    }

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Determine upload type (client upload or portfolio)
    const uploadType = formData.get('type') as string || 'client';
    const buffer = Buffer.from(await file.arrayBuffer());

    if (uploadType === 'portfolio') {
      // Save to public/portfolio
      const uploadDir = path.join(process.cwd(), 'public', 'portfolio');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);
      await writeFile(filePath, buffer);

      const portfolioFile = createPortfolioFile({
        file_name: fileName,
        original_name: file.name,
        file_type: file.type.includes('video') ? 'video' : 'image',
        file_size: buffer.length,
        mime_type: file.type,
      });

      return NextResponse.json({
        success: true,
        file: portfolioFile,
        url: `/portfolio/${fileName}`,
      });
    } else {
      // Client upload
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileName = `${clientId}-${Date.now()}-${file.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);
      await writeFile(filePath, buffer);

      const upload = createClientUpload(
        clientId,
        file.name,
        file.type.includes('video') ? 'video' : 'image',
        `/uploads/${fileName}`
      );

      return NextResponse.json({
        success: true,
        upload,
      });
    }
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  try {
    if (type === 'portfolio') {
      const { getPortfolioFiles } = await import('@/lib/db');
      const files = getPortfolioFiles();
      return NextResponse.json(files);
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  } catch (error) {
    console.error('Error fetching files:', error);
    return NextResponse.json({ error: 'Failed to fetch files' }, { status: 500 });
  }
}