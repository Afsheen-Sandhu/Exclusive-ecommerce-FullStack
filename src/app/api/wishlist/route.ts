import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { connectDB } from "@/lib/db/mongodb";
import Wishlist from "@/lib/models/Wishlist";

async function getUserIdFromToken(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return null;
  const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
  const { payload } = await jwtVerify(token, secret);
  return (payload.id as string) || null;
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const userId = await getUserIdFromToken(req);
    if (!userId) return NextResponse.json({ items: [] }, { status: 200 });

    const wishlist = await Wishlist.findOne({ userId }).lean();
    return NextResponse.json({ items: wishlist?.items || [] });
  } catch (e) {
    return NextResponse.json({ items: [] }, { status: 200 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    await connectDB();
    const userId = await getUserIdFromToken(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { items } = await req.json();
    const updated = await Wishlist.findOneAndUpdate(
      { userId },
      { $set: { items: items || [] } },
      { upsert: true, new: true }
    ).lean();
    return NextResponse.json({ items: updated.items || [] });
  } catch (e) {
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}


