import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// GET /api/products?search=...
export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams.get("search") ?? "";

  const products = await prisma.product.findMany({
    where: search
      ? {
          OR: [
            { name: { contains: search } },
            { sku: { contains: search } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(products);
}

// POST /api/products
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, sku, quantity } = body;

  if (!name || typeof name !== "string" || name.trim() === "") {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }

  const qty = Number(quantity);
  if (!Number.isInteger(qty) || qty < 0) {
    return NextResponse.json(
      { error: "Quantity must be a non-negative integer." },
      { status: 400 }
    );
  }

  const product = await prisma.product.create({
    data: {
      name: name.trim(),
      sku: sku?.trim() || null,
      quantity: qty,
    },
  });

  return NextResponse.json(product, { status: 201 });
}
