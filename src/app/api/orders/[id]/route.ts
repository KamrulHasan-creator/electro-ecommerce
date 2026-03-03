import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Order from "@/models/Order";

export async function PATCH(_: Request, { params }: { params: { id: string } }) {
  await dbConnect();
  await Order.findByIdAndUpdate(params.id, { paymentStatus: "Paid" });
  return NextResponse.json({ success: true });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await dbConnect();
  await Order.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}