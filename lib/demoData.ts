export const demoOSCE = {
  courseTitle: "成人吞嚥評估-OSCE教案01",
  theme: "成人吞嚥評估",
  level: "PGY",
  mode: "OSCE",
  stations: [
    {
      stationTitle: "腦中風後疑似吞嚥障礙之床邊評估與衛教",
      openingLine: "你好，我最近喝水很容易嗆到，家人很擔心，想請你幫我看看。",
      case: {
        name: "林志明",
        age: 68,
        sex: "男",
        chiefComplaint: "喝水容易嗆咳，進食時間變長。",
        presentIllness:
          "個案一週前因左側腦中風住院，意識清楚，可簡短回答。近三天開始嘗試由口進食，喝水時頻繁嗆咳，吃飯容易疲累，家屬擔心吸入性肺炎。",
        pastHistory: "高血壓、第二型糖尿病，無已知藥物過敏。",
        lifeStyle: "退休，平時與太太同住，過去可自行進食。",
        functionalLimitations:
          "目前需家屬協助備餐與提醒吞嚥安全，進食速度慢，對是否能正常吃飯感到焦慮。"
      },
      blueprint: {
        knowledge: ["吞嚥障礙危險因子", "吸入性肺炎風險", "床邊吞嚥評估流程"],
        skill: ["病史詢問", "吞嚥安全觀察", "衛教與風險說明"],
        attitude: ["同理病人焦慮", "尊重病人感受"],
        communication: ["使用病人聽得懂的語言", "確認病人與家屬理解"],
        clinicalReasoning: ["根據嗆咳、濕嗓音、疲累判斷吞嚥風險"],
        patientSafety: ["必要時建議暫緩自行喝水", "提醒口腔清潔與姿勢"],
        epa: "成人吞嚥功能評估",
        passingScore: 70
      },
      spSetting: {
        emotion: "擔心但願意配合",
        speechStyle: "語速稍慢，回答簡短",
        responseRules: ["沒問不要主動回答", "問到才回答", "追問才補充", "不主動提示答案"]
      },
      spScript: [
        { section: "建立關係", therapistQuestion: "您好，我是語言治療師，請問您的姓名？", spAnswer: "我叫林志明。" },
        { section: "確認身份", therapistQuestion: "請問您的生日或年齡？", spAnswer: "我68歲。" },
        { section: "主訴", therapistQuestion: "今天主要想請我們協助什麼？", spAnswer: "我喝水很容易嗆到。" },
        { section: "現病史", therapistQuestion: "這個情況從什麼時候開始？", spAnswer: "大概這幾天開始比較明顯。" },
        { section: "現病史", therapistQuestion: "是喝水比較容易嗆，還是吃固體也會？", spAnswer: "水比較容易嗆，飯有時候會吃很久。" },
        { section: "紅旗", therapistQuestion: "有沒有發燒、喘、痰變多？", spAnswer: "沒有發燒，但有時候痰比較多。" },
        { section: "嗓音", therapistQuestion: "喝完水後聲音會變濕濕的嗎？", spAnswer: "有時候會，好像喉嚨有水聲。" },
        { section: "進食功能", therapistQuestion: "一餐大概要吃多久？", spAnswer: "現在可能要40分鐘以上。" },
        { section: "疲累", therapistQuestion: "吃到後面會不會比較累？", spAnswer: "會，吃到後面就不太想吃。" },
        { section: "姿勢", therapistQuestion: "吃東西時通常坐起來嗎？", spAnswer: "有時候床頭有墊高，但不一定坐很直。" },
        { section: "口腔清潔", therapistQuestion: "每天有刷牙或清潔口腔嗎？", spAnswer: "有刷，但住院後比較少清乾淨。" },
        { section: "期待", therapistQuestion: "您最擔心什麼？", spAnswer: "我怕以後都不能正常吃飯。" },
        { section: "衛教", therapistQuestion: "我先說明安全吞嚥注意事項，可以嗎？", spAnswer: "好，麻煩你。" },
        { section: "確認理解", therapistQuestion: "我剛剛說的重點，您可以說看看嗎？", spAnswer: "要坐直、小口慢慢吃，嗆到要先停。" },
        { section: "結尾", therapistQuestion: "還有其他問題想問嗎？", spAnswer: "那我現在還可以自己喝水嗎？" },
        { section: "追問", therapistQuestion: "如果考生問喝水是否需先調整", spAnswer: "如果不安全，我願意先照你們建議。" },
        { section: "家屬", therapistQuestion: "家屬在照顧上有什麼困難？", spAnswer: "我太太很怕我嗆到，所以常不敢讓我喝水。" },
        { section: "用藥", therapistQuestion: "目前有吃什麼藥？", spAnswer: "血壓藥、糖尿病藥，住院後醫師有調整。" },
        { section: "過去史", therapistQuestion: "以前有吞嚥困難嗎？", spAnswer: "以前沒有。" },
        { section: "營養", therapistQuestion: "最近吃得有比較少嗎？", spAnswer: "有，因為怕嗆，所以吃比較少。" }
      ],
      checklist: [
        { id: "C01", domain: "基本溝通", item: "自我介紹並說明角色", weight: 1, score0: "未自我介紹", score1: "僅說明姓名或角色其中之一", score2: "完整說明姓名與語言治療師角色" },
        { id: "C02", domain: "基本溝通", item: "確認病人身份", weight: 1, score0: "未確認", score1: "只確認一項", score2: "確認姓名與年齡或生日" },
        { id: "C03", domain: "基本溝通", item: "告知評估目的", weight: 1, score0: "未說明", score1: "說明不完整", score2: "清楚說明吞嚥評估目的與流程" },
        { id: "C04", domain: "病史詢問", item: "詢問主要吞嚥困難表現", weight: 2, score0: "未詢問", score1: "僅籠統詢問", score2: "能區分喝水、固體、嗆咳與卡住" },
        { id: "C05", domain: "病史詢問", item: "詢問發生時間與病程變化", weight: 1, score0: "未詢問", score1: "部分詢問", score2: "完整詢問起始、頻率與惡化情形" },
        { id: "C06", domain: "病人安全", item: "詢問發燒、痰量、呼吸等吸入風險", weight: 2, score0: "未詢問", score1: "只問一項", score2: "完整詢問感染與呼吸風險" },
        { id: "C07", domain: "病人安全", item: "詢問濕嗓音或嗆咳後聲音改變", weight: 2, score0: "未詢問", score1: "僅簡單詢問", score2: "能連結濕嗓音與吞嚥安全" },
        { id: "C08", domain: "功能評估", item: "詢問進食時間與疲累", weight: 1, score0: "未詢問", score1: "部分詢問", score2: "完整詢問進食時間、疲累與攝取量" },
        { id: "C09", domain: "功能評估", item: "詢問進食姿勢與環境", weight: 1, score0: "未詢問", score1: "部分詢問", score2: "完整詢問姿勢、床頭角度與協助程度" },
        { id: "C10", domain: "衛教", item: "提供小口慢吞與避免邊吃邊說建議", weight: 1, score0: "未提供", score1: "提供但不完整", score2: "清楚說明並舉例" },
        { id: "C11", domain: "衛教", item: "提醒口腔清潔降低肺炎風險", weight: 1, score0: "未提醒", score1: "僅提及清潔", score2: "說明口腔清潔與吸入性肺炎關聯" },
        { id: "C12", domain: "結尾", item: "確認理解並允許提問", weight: 1, score0: "未確認", score1: "僅問有無問題", score2: "請病人回述重點並回應疑問" }
      ],
      standardAnswer: {
        bestPractice: ["先建立關係與確認身份", "完整詢問吞嚥症狀與吸入風險", "依風險提供安全建議"],
        bestEducation: ["進食時坐直", "小口慢吞", "避免邊吃邊說", "嗆咳或濕嗓音時暫停進食", "加強口腔清潔"],
        bestSuggestions: ["建議進一步安排吞嚥評估", "必要時搭配VFSS或FEES", "與醫療團隊討論飲食質地調整"]
      },
      mediaSuggestions: [
        { type: "VFSS", purpose: "判讀吞嚥安全", description: "可放入一段薄液吞嚥嗆入或滲入的VFSS示意片段，讓學員判讀風險。" },
        { type: "評估表單", purpose: "紀錄床邊吞嚥評估", description: "提供病史、口腔動作、試吞觀察、衛教紀錄欄位。" }
      ],
      commonMistakes: ["未確認身份", "未詢問吸入風險", "未注意濕嗓音", "直接建議喝水未評估安全", "未提供口腔清潔衛教"],
      debrief: ["吞嚥評估需優先考量病人安全", "嗆咳不等於唯一風險，濕嗓音與肺炎徵象也很重要", "衛教需具體且確認理解"]
    }
  ]
};

export const demoScore = {
  totalScore: 84,
  epaLevel: "Level 3b：可在低度監督下執行",
  domainScores: [
    { name: "基本溝通", score: 92, comment: "表現良好" },
    { name: "病史詢問", score: 86, comment: "表現良好" },
    { name: "病人安全", score: 78, comment: "達最低標準" },
    { name: "功能評估", score: 82, comment: "表現良好" },
    { name: "衛教", score: 80, comment: "表現良好" },
    { name: "結尾", score: 75, comment: "達最低標準" }
  ],
  itemScores: [],
  strengths: ["能建立基本互動", "能詢問嗆咳與進食困難", "能提供部分安全吞嚥建議"],
  improvements: ["需加強紅旗症狀與吸入性肺炎風險詢問", "需更完整說明口腔清潔的重要性", "結尾應請病人回述重點"],
  ilp: "建議安排一次成人吞嚥OSCE模擬練習，聚焦於紅旗辨識、濕嗓音判讀與家屬衛教。下一次練習請使用checklist自評，並由教師針對病人安全項目給予回饋。"
};
