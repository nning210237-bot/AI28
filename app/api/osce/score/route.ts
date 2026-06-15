import { NextResponse } from "next/server";
import { parseJSON } from "@/lib/oscePrompt";
import { demoScore } from "@/lib/demoData";

export const runtime = "nodejs";
export const maxDuration = 60;

function totalScore(itemScores: any[], checklist: any[]) {
  const totalWeight = checklist.reduce((s, c) => s + Number(c.weight || 1), 0);
  if (!totalWeight) return 0;
  const earned = checklist.reduce((s, c) => {
    const found = itemScores.find((x) => x.id === c.id);
    const raw = Number(found?.rawScore || 0);
    return s + (raw / 2) * Number(c.weight || 1);
  }, 0);
  return Math.round((earned / totalWeight) * 100);
}

function epa(score: number) {
  if (score >= 90) return "Level 4：可獨立執行";
  if (score >= 80) return "Level 3b：可在低度監督下執行";
  if (score >= 70) return "Level 3a：可在中度監督下執行";
  if (score >= 60) return "Level 2：可在直接監督下執行";
  return "Level 1：僅能觀察或需密集指導";
}

function domainScores(itemScores: any[], checklist: any[]) {
  const domains = Array.from(new Set(checklist.map((c) => c.domain)));
  return domains.map((domain: any) => {
    const items = checklist.filter((c) => c.domain === domain);
    const score = totalScore(itemScores, items);
    return {
      name: domain,
      score,
      comment: score >= 85 ? "表現良好" : score >= 70 ? "達最低標準" : "需加強"
    };
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const checklist = body.checklist || [];

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(demoScore);
    }

    const prompt = `
你是語言治療OSCE考官。
請依 checklist 逐項評分，不得直接憑印象給總分。
只輸出合法JSON，不要Markdown。

規則：
complete=2分，partial=1分，missing=0分。
每項都必須評分，不可漏評。
evidence需引用學生實際表現，若沒有請寫「未見明確表現」。

主題：${body.theme}
程度：${body.level}

學生互動紀錄：
${body.studentTranscript || ""}

Checklist：
${JSON.stringify(checklist, null, 2)}

輸出格式：
{
  "itemScores": [
    {
      "id": "C01",
      "domain": "string",
      "item": "string",
      "judgement": "complete/partial/missing",
      "rawScore": 2,
      "evidence": "string",
      "feedback": "string"
    }
  ],
  "strengths": ["string"],
  "improvements": ["string"],
  "ilp": "string"
}
`;

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        input: prompt,
        temperature: 0,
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

    const itemScores = (parsed.itemScores || []).map((x: any) => ({
      ...x,
      rawScore: x.judgement === "complete" ? 2 : x.judgement === "partial" ? 1 : 0
    }));

    const score = totalScore(itemScores, checklist);

    return NextResponse.json({
      totalScore: score,
      epaLevel: epa(score),
      domainScores: domainScores(itemScores, checklist),
      itemScores,
      strengths: parsed.strengths || [],
      improvements: parsed.improvements || [],
      ilp: parsed.ilp || ""
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "評分失敗" }, { status: 500 });
  }
}
