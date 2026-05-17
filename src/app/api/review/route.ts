import { NextResponse } from 'next/server';
import { getReviews, createReview, updateReviewApproval, getAllSettings } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const all = searchParams.get('all');

  try {
    const reviews = getReviews(all !== 'true');
    const settings = getAllSettings();

    return NextResponse.json({
      reviews,
      instagram: settings.instagram,
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.client_name || !body.content) {
      return NextResponse.json(
        { error: 'Name and content are required' },
        { status: 400 }
      );
    }

    const review = createReview({
      client_name: body.client_name,
      client_avatar: body.client_avatar || null,
      content: body.content,
      rating: body.rating || 5,
      video_id: body.video_id || null,
    });

    return NextResponse.json({
      ...review,
      message: 'Review submitted! It will be visible after admin approval.'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json({ error: 'Failed to create review' }, { status: 500 });
  }
}