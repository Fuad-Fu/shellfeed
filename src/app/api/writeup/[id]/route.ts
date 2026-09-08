import { NextRequest, NextResponse } from "next/server";
import { getWriteupById } from "@/db/writeup/data";

export const dynamic = "force-dynamic";

export async function GET(
    request:  NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const writeup = await getWriteupById(id);

        if (!writeup) {
            return NextResponse.json({ error: "Writeup not found" }, { status: 404 });
        }

        return NextResponse.json(writeup);
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}