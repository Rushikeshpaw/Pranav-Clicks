import { NextResponse } from 'next/server';
import { verifyAdmin, getReviews, updateReviewApproval, getBookings, updateBookingStatus, getPortfolio, updatePortfolioApproval, getAllSettings, setSetting } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, username, password, data } = body;

    // Login action
    if (action === 'login') {
      const admin = verifyAdmin(username, password);
      if (!admin) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
      return NextResponse.json({
        success: true,
        admin: { id: admin.id, username: admin.username }
      });
    }

    // Approve review
    if (action === 'approve_review') {
      const admin = verifyAdmin(username, password);
      if (!admin) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      updateReviewApproval(data.id, data.approved);
      return NextResponse.json({ success: true });
    }

    // Approve portfolio
    if (action === 'approve_portfolio') {
      const admin = verifyAdmin(username, password);
      if (!admin) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      updatePortfolioApproval(data.id, data.approved);
      return NextResponse.json({ success: true });
    }

    // Update booking status
    if (action === 'update_booking') {
      const admin = verifyAdmin(username, password);
      if (!admin) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      updateBookingStatus(data.id, data.status);
      return NextResponse.json({ success: true });
    }

    // Update settings
    if (action === 'update_settings') {
      const admin = verifyAdmin(username, password);
      if (!admin) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      Object.entries(data).forEach(([key, value]) => {
        setSetting(key, value as string);
      });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Admin action error:', error);
    return NextResponse.json({ error: 'Action failed' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  try {
    if (type === 'reviews') {
      const reviews = getReviews(false);
      return NextResponse.json(reviews);
    }

    if (type === 'bookings') {
      const bookings = getBookings();
      return NextResponse.json(bookings);
    }

    if (type === 'portfolio') {
      const portfolio = getPortfolio(undefined, false);
      return NextResponse.json(portfolio);
    }

    if (type === 'settings') {
      const settings = getAllSettings();
      return NextResponse.json(settings);
    }

    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  } catch (error) {
    console.error('Admin fetch error:', error);
    return NextResponse.json({ error: 'Fetch failed' }, { status: 500 });
  }
}