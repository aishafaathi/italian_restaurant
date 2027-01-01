import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const reservations = await prisma.reservation.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ reservations });
  } catch (error) {
    console.error("GET /api/reservations error:", error);
    return NextResponse.json(
      { error: "Failed to load reservations." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, guests, seating, notes } = body;

    if (!name || !email || !phone || !date || !time || !guests || !seating) {
      return NextResponse.json(
        { error: "Please fill in all required reservation fields." },
        { status: 400 }
      );
    }

    const reservation = await prisma.reservation.create({
      data: {
        name: String(name).trim(),
        email: String(email).trim(),
        phone: String(phone).trim(),
        date: String(date),
        time: String(time),
        guests: String(guests),
        seating: String(seating),
        notes: notes ? String(notes).trim() : null,
        status: "CONFIRMED",
      },
    });

    return NextResponse.json({ reservation }, { status: 201 });
  } catch (error) {
    console.error("POST /api/reservations error:", error);
    return NextResponse.json(
      { error: "Failed to create reservation." },
      { status: 500 }
    );
  }
}
