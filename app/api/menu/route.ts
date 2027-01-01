import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");

    const items = await prisma.menuItem.findMany({
      where: {
        ...(category && category !== "all" ? { category } : {}),
        ...(featured === "true" ? { featured: true } : {}),
      },
      orderBy: [{ category: "asc" }, { createdAt: "asc" }],
    });

    return NextResponse.json({ items });
  } catch (error) {
    console.error("GET /api/menu error:", error);
    return NextResponse.json(
      { error: "Failed to load menu items." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { slug, category, title, description, price, image, alt, tag, featured } = body;

    if (!slug || !category || !title || !description || typeof price !== "number" || !image || !alt) {
      return NextResponse.json(
        { error: "Missing required menu item fields." },
        { status: 400 }
      );
    }

    const item = await prisma.menuItem.create({
      data: {
        slug,
        category,
        title,
        description,
        price,
        image,
        alt,
        tag: tag ?? null,
        featured: Boolean(featured),
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error("POST /api/menu error:", error);
    return NextResponse.json(
      { error: "Failed to create menu item." },
      { status: 500 }
    );
  }
}
