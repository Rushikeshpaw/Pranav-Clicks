import { NextResponse } from 'next/server';
import { getPortfolio, getFeaturedPortfolio, createPortfolioItem, getAllSettings } from '@/lib/db';
import path from 'path';
import fs from 'fs';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const featured = searchParams.get('featured');
  const all = searchParams.get('all');

  try {
    let items;
    if (featured === 'true') {
      items = getFeaturedPortfolio();
    } else {
      items = getPortfolio(category, all !== 'true');
    }

    const settings = getAllSettings();
    const baseUrl = settings.hero_video_url || '/portfolio';

    // Add signed URLs (in production, use actual signed URLs with expiry)
    const itemsWithUrls = items.map(item => ({
      ...item,
      asset_url: `${baseUrl}/${item.file_name}`,
      thumbnail_url: item.thumbnail_url || null,
    }));

    return NextResponse.json(itemsWithUrls);
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    return NextResponse.json({ error: 'Failed to fetch portfolio' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // In production, add admin authentication check here
    const item = createPortfolioItem({
      title: body.title,
      description: body.description || null,
      category: body.category || 'other',
      file_name: body.file_name,
      file_type: body.file_type || 'video',
      thumbnail_url: body.thumbnail_url || null,
      embed_url: body.embed_url || null,
      is_featured: body.is_featured || 0,
      is_approved: 0, // Requires approval
    });

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error('Error creating portfolio item:', error);
    return NextResponse.json({ error: 'Failed to create portfolio item' }, { status: 500 });
  }
}