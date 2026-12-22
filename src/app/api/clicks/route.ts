import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { linkIds } from "@/data/profile";

export const dynamic = "force-dynamic";

/** 모든 링크의 클릭 수 조회: { [linkId]: count } */
export async function GET() {
  try {
    const col = await getClicksCollection();
    const docs = await col.find({ _id: { $in: linkIds } }).toArray();
    const counts: Record<string, number> = {};
    for (const doc of docs) counts[doc._id] = doc.count;
    return NextResponse.json(counts);
  } catch (err) {
    console.error("[GET /api/clicks]", err);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** 링크 클릭 1회 기록. body: { id: string } */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const id = body?.id;

  // 등록된 링크 id만 허용 (임의 키가 DB에 쌓이지 않도록)
  if (typeof id !== "string" || !linkIds.includes(id)) {
    return NextResponse.json({ error: "잘못된 링크 id" }, { status: 400 });
  }

  try {
    const col = await getClicksCollection();
    const doc = await col.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" }
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (err) {
    console.error("[POST /api/clicks]", err);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
