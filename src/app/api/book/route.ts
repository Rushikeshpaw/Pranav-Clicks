import { NextResponse } from 'next/server';
import { createBooking } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.client_phone || !body.event_date || !body.event_type || !body.package_type) {
      return NextResponse.json(
        { error: 'Phone, event date, event type, and package type are required' },
        { status: 400 }
      );
    }

    const booking = createBooking({
      client_name: body.client_name || 'Guest',
      client_email: body.client_email || null,
      client_phone: body.client_phone,
      event_date: body.event_date,
      event_type: body.event_type,
      package_type: body.package_type,
      message: body.message || null,
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const { getBookings } = await import('@/lib/db');
    const bookings = getBookings();
    return NextResponse.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
  }
}