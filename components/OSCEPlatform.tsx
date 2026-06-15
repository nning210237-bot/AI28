"use client";

import { useState } from "react";

const themes = [
  "成人吞嚥評估",
  "成人吞嚥治療",
  "成人嗓音評估",
  "成人嗓音治療",
  "成人失語症評估",
  "成人失語症治療",
  "成人言語評估",
  "成人言語治療",
  "兒童構音評估",
  "兒童構音治療",
  "兒童語言評估",
  "兒童語言治療",
  "兒童吞嚥評估",
  "兒童吞嚥治療"
];

const mediaOptions = ["圖片", "VFSS", "FEES", "CT", "MRI", "影片", "評估表單"];

export default function OSCEPlatform() {
  const [title, setTitle] = useState("成人吞嚥評估-OSCE教案01");
  const [theme, setTheme] = useState("成人吞嚥評估");
  const [level, setLevel] = useState("PGY");
  const [mode, setMode] = useState("OSCE");
  const [stationCount, setStationCount] = useState(1);
  const [includeMedia, setIncludeMedia] = useState(false);
  const [mediaTypes, setMediaTypes] = useState<string[]>([]);
  const [teacherNeeds, setTeacherNeeds] = useState("");
  const [result, setResult] = useState<any>(null);
  const [stationIndex, setStationIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [score, setScore] = useState<any>(null);
  const [scoring, setScoring] = useState(false);

  const station = result?.stations?.[stationIndex];

  function toggleMedia(type: string) {
    setMediaTypes((prev) =>
      prev.includes(type) ? prev.filter((x) => x !== type) : [...prev, type]
    );
  }

  async function generate() {
    setLoading(true);
    setScore(null);
    setResult(null);
    const res = await fetch("/api/osce/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        theme,
        level,
        mode,
        stationCount,
        includeMedia,
        mediaTypes,
        teacherNeeds
      })
    });
    const data = await res.json();
    setResult(data);
    setStationIndex(0);
    setLoading(false);
  }

  async function runScore() {
    if (!station?.checklist) return;
    setScoring(true);
    const res = await fetch("/api/osce/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        theme,
        level,
        studentTranscript: transcript,
        checklist: station.checklist
      })
    });
    const data = await res.json();
    setScore(data);
    setScoring(false);
  }

  return (
    <main className="container">
      <div className="header">
        <h1>TeachFlow AI OSCE</h1>
        <p>語言治療 AI 教案生成、AI 病人模擬、Checklist 評分、EPA 與 ILP 回饋平台</p>
      </div>

      <div className="grid">
        <section className="card">
          <h2>教案設定</h2>

          <label className="label">教案名稱</label>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />

          <label className="label">主題</label>
          <select className="select" value={theme} onChange={(e) => setTheme(e.target.value)}>
            {themes.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>

          <label className="label">程度</label>
          <div className="segment">
            {["UGY", "PGY", "新進治療師", "ST學生"].map((x) => (
              <button
                key={x}
                className={level === x ? "active" : ""}
                onClick={() => setLevel(x)}
              >
                {x}
              </button>
            ))}
          </div>

          <label className="label">評核模式</label>
          <select className="select" value={mode} onChange={(e) => setMode(e.target.value)}>
            {["OSCE", "Mini-CEX", "DOPS", "CbD"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>

          <label className="label">AI生成題目數量</label>
          <select
            className="select"
            value={stationCount}
            onChange={(e) => setStationCount(Number(e.target.value))}
          >
            {[1, 3, 5, 10, 20].map((n) => (
              <option key={n} value={n}>
                {n} 題
              </option>
            ))}
          </select>

          <label className="label">
            <input
              type="checkbox"
              checked={includeMedia}
              onChange={(e) => setIncludeMedia(e.target.checked)}
            />{" "}
            加入圖片／VFSS／FEES 等素材建議
          </label>

          {includeMedia && (
            <div className="pills">
              {mediaOptions.map((x) => (
                <button
                  key={x}
                  className={`pill ${mediaTypes.includes(x) ? "active" : ""}`}
                  onClick={() => toggleMedia(x)}
                >
                  {x}
                </button>
              ))}
            </div>
          )}

          <label className="label">教師需求</label>
          <textarea
            className="textarea"
            value={teacherNeeds}
            onChange={(e) => setTeacherNeeds(e.target.value)}
            placeholder="例如：希望加入紅旗辨識、吞嚥安全、家屬衛教、VFSS判讀..."
          />

          <button className="primary" onClick={generate} disabled={loading}>
            {loading ? "AI生成中..." : "生成OSCE教案"}
          </button>
        </section>

        <section className="card">
          <h2>案例編輯器</h2>

          {!result && <p>尚未生成教案。按下左側「生成OSCE教案」即可開始。</p>}

          {result?.demoMode && (
            <div className="section">
              <strong>目前為 Demo 模式：</strong>尚未設定 OPENAI_API_KEY，因此系統使用範例資料。部署後請到 Vercel 加入環境變數。
            </div>
          )}

          {result?.stations?.length > 0 && (
            <>
              <div className="tabs">
                {result.stations.map((s: any, i: number) => (
                  <button
                    key={i}
                    className={`tab ${stationIndex === i ? "active" : ""}`}
                    onClick={() => {
                      setStationIndex(i);
                      setScore(null);
                    }}
                  >
                    第{i + 1}題
                  </button>
                ))}
              </div>

              <div className="section">
                <h3>{station.stationTitle}</h3>
                <p><strong>開場白：</strong>{station.openingLine}</p>
                <div className="kv"><strong>姓名</strong><span>{station.case?.name}</span></div>
                <div className="kv"><strong>年齡</strong><span>{station.case?.age}</span></div>
                <div className="kv"><strong>主訴</strong><span>{station.case?.chiefComplaint}</span></div>
                <div className="kv"><strong>現病史</strong><span>{station.case?.presentIllness}</span></div>
              </div>

              <div className="section">
                <h3>Blueprint</h3>
                <span className="badge">{station.blueprint?.epa}</span>
                <span className="badge">通過標準 {station.blueprint?.passingScore}</span>
                <p><strong>病人安全：</strong>{station.blueprint?.patientSafety?.join("、")}</p>
              </div>

              <div className="section">
                <h3>影像／附件素材建議</h3>
                {station.mediaSuggestions?.length ? (
                  station.mediaSuggestions.map((m: any, i: number) => (
                    <p key={i}>
                      <strong>{m.type}：</strong>{m.description}
                    </p>
                  ))
                ) : (
                  <p>本題未設定影像素材。</p>
                )}
              </div>

              <div className="section">
                <h3>SP 劇本</h3>
                <div className="tableWrap">
                  <table>
                    <thead>
                      <tr>
                        <th>架構</th>
                        <th>治療師可能提問</th>
                        <th>SP回答</th>
                      </tr>
                    </thead>
                    <tbody>
                      {station.spScript?.map((r: any, i: number) => (
                        <tr key={i}>
                          <td>{r.section}</td>
                          <td>{r.therapistQuestion}</td>
                          <td>{r.spAnswer}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="section">
                <h3>Checklist</h3>
                <div className="tableWrap">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>向度</th>
                        <th>項目</th>
                        <th>0分</th>
                        <th>1分</th>
                        <th>2分</th>
                      </tr>
                    </thead>
                    <tbody>
                      {station.checklist?.map((c: any) => (
                        <tr key={c.id}>
                          <td>{c.id}</td>
                          <td>{c.domain}</td>
                          <td>{c.item}</td>
                          <td>{c.score0}</td>
                          <td>{c.score1}</td>
                          <td>{c.score2}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="section">
                <h3>AI評分</h3>
                <textarea
                  className="textarea"
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="貼上學生與AI病人的對話紀錄，或語音轉文字內容。"
                />
                <button className="primary" onClick={runScore} disabled={scoring}>
                  {scoring ? "AI評分中..." : "結束並AI評分"}
                </button>

                {score && !score.error && (
                  <div className="scoreBox" style={{ marginTop: 18 }}>
                    <div className="scoreNumber">
                      <div>總分</div>
                      <strong>{score.totalScore}</strong>
                      <p>{score.epaLevel}</p>
                    </div>
                    <div>
                      {score.domainScores?.map((d: any) => (
                        <div key={d.name} style={{ marginBottom: 12 }}>
                          <strong>{d.name}｜{d.score}</strong>
                          <div className="bar"><span style={{ width: `${d.score}%` }} /></div>
                          <small>{d.comment}</small>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {score && !score.error && (
                  <>
                    <div className="section">
                      <h3>優勢</h3>
                      <ul>{score.strengths?.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul>
                    </div>
                    <div className="section">
                      <h3>待改善</h3>
                      <ul>{score.improvements?.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul>
                    </div>
                    <div className="section">
                      <h3>AI生成ILP</h3>
                      <p>{score.ilp}</p>
                    </div>
                  </>
                )}

                {score?.error && <p style={{ color: "crimson" }}>{score.error}</p>}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
