export type GenerateInput = {
  title: string;
  theme: string;
  level: string;
  mode: string;
  stationCount: number;
  includeMedia: boolean;
  mediaTypes: string[];
  teacherNeeds?: string;
};

export function buildOSCEPrompt(input: GenerateInput) {
  return `
你是台灣醫學中心語言治療OSCE命題委員會。
請輸出可直接放入平台的合法 JSON。
不要輸出 Markdown，不要加任何說明文字。

使用者設定：
教案名稱：${input.title}
主題：${input.theme}
學員程度：${input.level}
評核模式：${input.mode}
題數：${input.stationCount}
需要影像素材：${input.includeMedia ? "是" : "否"}
影像素材類型：${input.mediaTypes.join("、") || "無"}
教師需求：${input.teacherNeeds || "無"}

規則：
1. 必須產生 ${input.stationCount} 站。
2. 每站至少 12 個 checklist。若使用者要求正式完整教案，可再擴充至30項。
3. 每站至少 20 組 SP 問答。若使用者要求正式完整教案，可再擴充至50組。
4. 所有內容用繁體中文。
5. checklist 必須可評分，包含0/1/2分標準。
6. SP設定必須包含：沒問不主動回答、追問才補充、不提示答案。
7. 若選擇VFSS/FEES等影像，請只產生素材建議，不要假造影像網址。
8. 姓名、年齡、病史、SP回答、標準答案需一致。

JSON格式如下：
{
  "courseTitle": "string",
  "theme": "string",
  "level": "string",
  "mode": "string",
  "stations": [
    {
      "stationTitle": "string",
      "openingLine": "string",
      "case": {
        "name": "string",
        "age": 0,
        "sex": "string",
        "chiefComplaint": "string",
        "presentIllness": "string",
        "pastHistory": "string",
        "lifeStyle": "string",
        "functionalLimitations": "string"
      },
      "blueprint": {
        "knowledge": ["string"],
        "skill": ["string"],
        "attitude": ["string"],
        "communication": ["string"],
        "clinicalReasoning": ["string"],
        "patientSafety": ["string"],
        "epa": "string",
        "passingScore": 70
      },
      "spSetting": {
        "emotion": "string",
        "speechStyle": "string",
        "responseRules": ["string"]
      },
      "spScript": [
        {
          "section": "string",
          "therapistQuestion": "string",
          "spAnswer": "string"
        }
      ],
      "checklist": [
        {
          "id": "C01",
          "domain": "string",
          "item": "string",
          "weight": 1,
          "score0": "string",
          "score1": "string",
          "score2": "string"
        }
      ],
      "standardAnswer": {
        "bestPractice": ["string"],
        "bestEducation": ["string"],
        "bestSuggestions": ["string"]
      },
      "mediaSuggestions": [
        {
          "type": "string",
          "purpose": "string",
          "description": "string"
        }
      ],
      "commonMistakes": ["string"],
      "debrief": ["string"]
    }
  ]
}
`;
}

export function parseJSON(text: string) {
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(text.slice(start, end + 1));
    throw new Error("AI回傳不是JSON");
  }
}
