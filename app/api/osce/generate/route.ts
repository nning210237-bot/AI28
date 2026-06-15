import { NextResponse } from "next/server";
import { buildOSCEPrompt, parseJSON } from "@/lib/oscePrompt";
import { demoOSCE } from "@/lib/demoData";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      const stationCount = Math.min(Math.max(Number(body.stationCount || 1), 1), 20);
      return NextResponse.json({
        ...demoOSCE,
        courseTitle: body.title || demoOSCE.courseTitle,
        theme: body.theme || demoOSCE.theme,
        level: body.level || demoOSCE.level,
        mode: body.mode || demoOSCE.mode,
        stations: Array.from({ length: stationCount }).map((_, i) => ({
          ...demoOSCE.stations[0],
          stationTitle: `${demoOSCE.stations[0].stationTitle}（第${i + 1}題）`
        })),
        demoMode: true
      });
    }

    const stationCount = Math.min(Math.max(Number(body.stationCount || 1), 1), 20);
    const prompt = buildOSCEPrompt({
      title: body.title || "OSCE教案",
      theme: body.theme || "成人吞嚥評估",
      level: body.level || "PGY",
      mode: body.mode || "OSCE",
      stationCount,
      includeMedia: Boolean(body.includeMedia),
      mediaTypes: body.mediaTypes || [],
      teacherNeeds: body.teacherNeeds || ""
    });

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        input: prompt,
        temperature: 0.2,
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      const detail = await response.text();
      return NextResponse.json({ error: "OpenAI API 錯誤", detail }, { status: 500 });
    }

    const data = await response.json();
    const text = data.output_text || data.output?.[0]?.content?.[0]?.text || "";
    const parsed = parseJSON(text);

    return NextResponse.json(parsed);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "生成失敗" }, { status: 500 });
  }
}
