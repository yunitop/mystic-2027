/* Mystic 2027 — 22 Major Arcana (art symbols + names, keywords, meanings in 5 languages) */
window.TAROT_SYMBOLS = {
  fool: '<path d="M50 14l7 22 22 7-22 7-7 22-7-22-22-7 22-7z"/><circle cx="22" cy="20" r="2.4" fill="currentColor" stroke="none"/><circle cx="80" cy="26" r="2" fill="currentColor" stroke="none"/><circle cx="82" cy="72" r="1.8" fill="currentColor" stroke="none"/><path d="M16 86c8-9 20-9 28 0M56 86c8-9 20-9 28 0" opacity=".55"/>',
  magician: '<path d="M50 44C40 28 22 28 22 44S40 60 50 44S78 28 78 44S60 60 50 44Z"/><path d="M50 10v16"/><circle cx="50" cy="8" r="3" fill="currentColor" stroke="none"/><path d="M24 86h52"/><circle cx="30" cy="30" r="1.8" fill="currentColor" stroke="none"/><circle cx="70" cy="28" r="1.8" fill="currentColor" stroke="none"/>',
  priestess: '<path d="M59.6 26.1A30 30 0 1 0 59.6 73.9A24 24 0 1 1 59.6 26.1Z"/><path d="M22 20v64M78 20v64" opacity=".65"/><path d="M15 20h14M71 20h14M15 84h14M71 84h14"/><path d="M36 20h28M36 84h28" opacity=".4"/>',
  empress: '<path d="M26 46l-5-22 14 11L50 18l15 17 14-11-5 22z"/><circle cx="50" cy="66" r="11"/><path d="M50 77v13M43 84h14"/>',
  emperor: '<path d="M28 42l7-18 15 10 15-10 7 18z"/><path d="M32 42v34h36V42"/><path d="M32 54h36M32 66h36" opacity=".55"/><path d="M24 84h52"/>',
  hierophant: '<path d="M28 84V42l22-22 22 22v42" opacity=".55"/><circle cx="50" cy="48" r="9"/><path d="M50 57v20M50 66h9M50 73h7"/>',
  lovers: '<circle cx="39" cy="60" r="17"/><circle cx="61" cy="60" r="17"/><path d="M50 12l3.5 7 7.5 1-5.5 5.2 1.4 7.5-6.9-3.7-6.9 3.7 1.4-7.5L38 20l7.5-1z" fill="currentColor" stroke="none"/>',
  chariot: '<circle cx="50" cy="58" r="20"/><circle cx="50" cy="58" r="5"/><path d="M50 38v40M30 58h40M36 44l28 28M64 44L36 72" opacity=".8"/><path d="M10 32c14-6 26 0 38 12M90 32c-14-6-26 0-38 12" opacity=".65"/>',
  strength: '<circle cx="50" cy="56" r="16"/><path d="M50 28v-9M34 34l-6-7M66 34l6-7M22 50l-9-3M78 50l9-3M23 68l-8 4M77 68l8 4M38 82l-4 7M62 82l4 7M50 84v9" opacity=".75"/><path d="M42 52l5 3M58 52l-5 3M45 62c3 2 7 2 10 0"/>',
  hermit: '<path d="M50 12c-6 0-10 4-10 10h20c0-6-4-10-10-10z" opacity=".7"/><path d="M34 26h32l6 34-22 24-22-24z"/><path d="M50 42l4.5 8 9 1.2-6.4 6.4 1.5 9-8.6-4.7-8.6 4.7 1.5-9-6.4-6.4 9-1.2z" fill="currentColor" stroke="none" opacity=".85"/>',
  wheel: '<circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="19" opacity=".5"/><circle cx="50" cy="50" r="4" fill="currentColor"/><path d="M50 22v56M22 50h56M30 30l40 40M70 30L30 70"/><circle cx="50" cy="13" r="2.4" fill="currentColor" stroke="none"/><circle cx="87" cy="50" r="2.4" fill="currentColor" stroke="none"/><circle cx="50" cy="87" r="2.4" fill="currentColor" stroke="none"/><circle cx="13" cy="50" r="2.4" fill="currentColor" stroke="none"/>',
  justice: '<path d="M50 16v68M28 86h44M24 30h52"/><path d="M24 30L14 54M24 30l10 24M76 30L66 54M76 30l10 24" opacity=".65"/><path d="M12 54h24c0 8-5 12-12 12s-12-4-12-12z"/><path d="M64 54h24c0 8-5 12-12 12s-12-4-12-12z"/><circle cx="50" cy="28" r="3" fill="currentColor"/>',
  hanged: '<path d="M50 10v14M30 24h40M50 24v12"/><path d="M36 36h28l-8 18H44z"/><path d="M44 54v10M56 54v10M44 64l-4 6M56 64l4 6"/><circle cx="50" cy="76" r="8"/>',
  death: '<path d="M50 52c-10-18-30-24-32-8-2 12 14 16 32 8z"/><path d="M50 52c10-18 30-24 32-8 2 12-14 16-32 8z"/><path d="M50 52c-8 14-22 22-26 12-3-8 10-12 26-12z"/><path d="M50 52c8 14 22 22 26 12 3-8-10-12-26-12z"/><path d="M50 34v34"/><path d="M48 34l-5-8M52 34l5-8"/><circle cx="41" cy="24" r="2.2" fill="currentColor" stroke="none"/><circle cx="59" cy="24" r="2.2" fill="currentColor" stroke="none"/>',
  temperance: '<path d="M20 28h22c0 11-5 18-11 18s-11-7-11-18z"/><path d="M31 46v20M23 66h16"/><path d="M58 28h22c0 11-5 18-11 18s-11-7-11-18z"/><path d="M69 46v20M61 66h16"/><path d="M50 34c3 4 3 10 0 14-3-4-3-10 0-14z" fill="currentColor" stroke="none" opacity=".85"/>',
  devil: '<rect x="12" y="56" width="30" height="17" rx="8.5" transform="rotate(-45 27 64.5)"/><rect x="58" y="27" width="30" height="17" rx="8.5" transform="rotate(-45 73 35.5)"/><path d="M42 58l16-16" stroke-dasharray="3 6" opacity=".8"/>',
  tower: '<path d="M34 28h26v56H34z"/><path d="M30 28l6-10h22l6 10z"/><path d="M39 44h7v9h-7zM49 44h7v9h-7z" opacity=".65"/><path d="M82 10L68 34h10L66 54"/><path d="M28 84h38"/><path d="M20 74l7-5M80 74l-7-5" opacity=".65"/>',
  star: '<path d="M50 18l7 20 21 1-17 12 6 21-17-12-17 12 6-21-17-12 21-1z"/><path d="M20 22l1.4 3.6 3.6 1.4-3.6 1.4L20 32l-1.4-3.6L15 27l3.6-1.4z" fill="currentColor" stroke="none" opacity=".8"/><path d="M81 70l1.4 3.6 3.6 1.4-3.6 1.4L81 80l-1.4-3.6L76 75l3.6-1.4z" fill="currentColor" stroke="none" opacity=".8"/><path d="M80 22l1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1z" fill="currentColor" stroke="none" opacity=".7"/><path d="M20 72c4 5 12 5 18 0" opacity=".5"/>',
  moon: '<path d="M64.1 26.1A30 30 0 1 0 64.1 73.9A24 24 0 1 1 64.1 26.1Z"/><path d="M78 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="currentColor" stroke="none"/><path d="M22 80c6-4 12-4 18 0M56 86c6-4 12-4 18 0" opacity=".5"/>',
  sun: '<circle cx="50" cy="48" r="16"/><path d="M50 26v-12M50 70v12M28 48H16M72 48h12M34.4 32.4L26 24M65.6 32.4L74 24M34.4 63.6L26 72M65.6 63.6L74 72"/>',
  judgement: '<path d="M16 50l44-16v38L16 58z"/><path d="M60 34c10-4 18 4 18 14s-8 18-18 14"/><path d="M84 32c6 7 6 25 0 32M90 22c10 13 10 41 0 54" opacity=".55"/>',
  world: '<circle cx="50" cy="50" r="19"/><path d="M31 50h38M50 31c-8 6-8 32 0 38M50 31c8 6 8 32 0 38" opacity=".55"/><path d="M26 50c-9-11-7-23 5-29M74 50c9-11 7-23-5-29M26 50c-9 11-7 23 5 29M74 50c9 11 7 23-5 29" opacity=".75"/><path d="M50 10l2.2 4.6 4.8.7-3.5 3.4.8 4.8-4.3-2.3-4.3 2.3.8-4.8-3.5-3.4 4.8-.7z" fill="currentColor" stroke="none"/>'
};

window.TAROT_DECK = [
  {
    id: 0, num: "0", sym: "fool", c1: "#f7b733", c2: "#7c2d12",
    n: { en: "The Fool", ko: "바보", ja: "愚者", zh: "愚者", vi: "Kẻ Khờ" },
    k: {
      en: ["New beginnings", "Freedom", "Leap of faith"],
      ko: ["새로운 시작", "자유", "첫걸음"],
      ja: ["新しい始まり", "自由", "第一歩"],
      zh: ["新的开始", "自由", "第一步"],
      vi: ["Khởi đầu mới", "Tự do", "Bước đầu tiên"]
    },
    u: {
      en: "A fresh chapter opens. Trust your curiosity and take the first step — the path appears as you walk it.",
      ko: "새로운 장이 열립니다. 호기심을 믿고 첫걸음을 내딛으세요 — 길은 걸어가면서 보입니다.",
      ja: "新しい章が始まります。好奇心を信じて第一歩を踏み出しましょう — 道は歩きながら現れます。",
      zh: "新的篇章正在展开。相信你的好奇心，迈出第一步——路会在脚下显现。",
      vi: "Một chương mới đang mở ra. Hãy tin vào sự tò mò và bước bước đầu tiên — con đường sẽ hiện ra khi bạn đi."
    },
    r: {
      en: "Excitement without a plan scatters your energy. Look before you leap.",
      ko: "계획 없는 설렘은 에너지를 흩어지게 합니다. 뛰기 전에 주변을 한 번 살펴보세요.",
      ja: "計画のない高まりはエネルギーを散らします。跳ぶ前に周りを確認しましょう。",
      zh: "没有计划的兴奋会分散你的能量。跃出之前先看清方向。",
      vi: "Hứng khởi mà thiếu kế hoạch sẽ làm năng lượng phân tán. Hãy nhìn kỹ trước khi nhảy."
    },
    a: {
      en: "Say yes to one new adventure this week.",
      ko: "이번 주에 새로운 모험 하나에 ‘예스’라고 말해 보세요.",
      ja: "今週、新しい冒険にひとつ「はい」と言ってみましょう。",
      zh: "本周对一次新的冒险说“好”。",
      vi: "Hãy nói “có” với một cuộc phiêu lưu mới trong tuần này."
    }
  },
  {
    id: 1, num: "I", sym: "magician", c1: "#a78bfa", c2: "#312e81",
    n: { en: "The Magician", ko: "마법사", ja: "魔術師", zh: "魔术师", vi: "Pháp Sư" },
    k: {
      en: ["Manifestation", "Focus", "Skill"],
      ko: ["현현", "집중", "재능"],
      ja: ["顕現", "集中", "才能"],
      zh: ["显化", "专注", "才能"],
      vi: ["Hiện thực hóa", "Tập trung", "Tài năng"]
    },
    u: {
      en: "You have every tool you need. Focus your will and turn an idea into reality.",
      ko: "필요한 도구는 이미 다 당신 손에 있습니다. 의지를 모아 생각을 현실로 만들어 보세요.",
      ja: "必要な道具はもうすべてそろっています。意志を集中し、アイデアを現実に変えましょう。",
      zh: "你需要的工具都已齐备。集中意志，把想法变为现实。",
      vi: "Bạn đã có đủ mọi công cụ cần thiết. Hãy tập trung ý chí và biến ý tưởng thành hiện thực."
    },
    r: {
      en: "Self-doubt or a half-finished plan is delaying you. Pick one goal and go all in.",
      ko: "자신감 부족이나 미완성 계획이 발목을 잡습니다. 목표 하나를 정하고 전력으로 나아가세요.",
      ja: "自信のなさや未完成の計画が足を引っ張っています。目標をひとつ決めて全力で進みましょう。",
      zh: "自我怀疑或半途而废的计划正在拖住你。选定一个目标，全力以赴。",
      vi: "Sự thiếu tự tin hoặc kế hoạch dở dang đang níu bước bạn. Chọn một mục tiêu và dồn toàn lực."
    },
    a: {
      en: "Write down one goal and the very next step.",
      ko: "목표 하나와 바로 다음 단계를 적어 보세요.",
      ja: "目標をひとつと、すぐ次の一歩を書き留めましょう。",
      zh: "写下你的一个目标和紧接着的下一步。",
      vi: "Viết ra một mục tiêu và bước ngay tiếp theo."
    }
  },
  {
    id: 2, num: "II", sym: "priestess", c1: "#60a5fa", c2: "#1e1b4b",
    n: { en: "The High Priestess", ko: "여사제", ja: "女教皇", zh: "女祭司", vi: "Nữ Tư Tế" },
    k: {
      en: ["Intuition", "Mystery", "Wisdom"],
      ko: ["직관", "신비", "지혜"],
      ja: ["直感", "神秘", "知恵"],
      zh: ["直觉", "神秘", "智慧"],
      vi: ["Trực giác", "Huyền bí", "Trí tuệ"]
    },
    u: {
      en: "The answer is already within you. Slow down and listen to your inner voice.",
      ko: "답은 이미 당신 안에 있습니다. 잠시 속도를 늦추고 내면의 목소리에 귀 기울이세요.",
      ja: "答えはすでにあなたの中にあります。少し立ち止まって内なる声に耳を傾けましょう。",
      zh: "答案早已在你心中。放慢脚步，倾听内在的声音。",
      vi: "Câu trả lời đã ở trong bạn. Hãy chậm lại và lắng nghe tiếng nói bên trong."
    },
    r: {
      en: "You are looking outside for answers you already know. Trust your gut.",
      ko: "이미 알고 있는 답을 바깥에서 찾고 있습니다. 직감을 믿으세요.",
      ja: "すでに知っている答えを外に探しています。直感を信じてください。",
      zh: "你正在向外寻找自己早已知道的答案。相信你的直觉。",
      vi: "Bạn đang tìm câu trả lời ở bên ngoài dù trong lòng đã biết. Hãy tin vào linh cảm."
    },
    a: {
      en: "Spend ten quiet minutes with your thoughts today.",
      ko: "오늘 조용히 생각에 잠기는 10분을 만들어 보세요.",
      ja: "今日は静かに考える10分間をつくりましょう。",
      zh: "今天留出十分钟，安静地与自己的思绪相处。",
      vi: "Dành mười phút yên tĩnh bên những suy nghĩ của mình hôm nay."
    }
  },
  {
    id: 3, num: "III", sym: "empress", c1: "#34d399", c2: "#065f46",
    n: { en: "The Empress", ko: "여황제", ja: "女帝", zh: "女皇", vi: "Nữ Hoàng" },
    k: {
      en: ["Abundance", "Nurture", "Creativity"],
      ko: ["풍요", "돌봄", "창의성"],
      ja: ["豊かさ", "育み", "創造"],
      zh: ["丰盛", "滋养", "创造力"],
      vi: ["Thịnh vượng", "Nuôi dưỡng", "Sáng tạo"]
    },
    u: {
      en: "Something you tend with love is about to bloom — a relationship, project, or self-care.",
      ko: "사랑으로 가꾼 무언가가 곧 꽃을 피웁니다 — 관계, 프로젝트, 혹은 자기 돌봄.",
      ja: "愛を込めて育てた何かが花開こうとしています — 人間関係、プロジェクト、または自分をいたわること。",
      zh: "你用爱浇灌的事物即将绽放——一段关系、一个项目，或对自己的照顾。",
      vi: "Một điều bạn chăm chút bằng yêu thương sắp nở hoa — một mối quan hệ, dự án, hoặc sự tự chăm sóc."
    },
    r: {
      en: "Fatigue asks you to be gentle with yourself before you give more.",
      ko: "지쳐 있다면 더 베풀기 전에 스스로를 다정하게 돌봐 주세요.",
      ja: "疲れているなら、さらに与える前に自分をやさしくいたわりましょう。",
      zh: "疲惫提醒你，在付出更多之前先温柔地对待自己。",
      vi: "Sự mệt mỏi nhắc bạn hãy dịu dàng với chính mình trước khi cho đi thêm."
    },
    a: {
      en: "Nurture one thing that makes you feel alive.",
      ko: "당신을 살아 있게 하는 한 가지를 돌보세요.",
      ja: "あなたを生き生きさせるものをひとつ育てましょう。",
      zh: "用心滋养一件让你感到活着的事。",
      vi: "Hãy nuôi dưỡng một điều khiến bạn thấy mình đang sống."
    }
  },
  {
    id: 4, num: "IV", sym: "emperor", c1: "#fb7185", c2: "#7f1d1d",
    n: { en: "The Emperor", ko: "황제", ja: "皇帝", zh: "皇帝", vi: "Hoàng Đế" },
    k: {
      en: ["Structure", "Authority", "Stability"],
      ko: ["구조", "권위", "안정"],
      ja: ["構造", "権威", "安定"],
      zh: ["结构", "权威", "稳定"],
      vi: ["Cấu trúc", "Uy quyền", "Ổn định"]
    },
    u: {
      en: "Discipline builds your kingdom. Set boundaries and create a plan that lasts.",
      ko: "규율이 당신의 왕국을 만듭니다. 경계를 세우고 오래가는 계획을 세우세요.",
      ja: "規律があなたの王国をつくります。境界を引き、長く続く計画を立てましょう。",
      zh: "纪律筑起你的王国。划定边界，制定能长久的计划。",
      vi: "Kỷ luật xây nên vương quốc của bạn. Hãy đặt ranh giới và lập một kế hoạch bền lâu."
    },
    r: {
      en: "Too much control or too little order is creating tension. Loosen the grip.",
      ko: "과한 통제 혹은 부족한 질서가 긴장을 만듭니다. 힘을 조금 느슨하게 풀어 보세요.",
      ja: "過度なコントロールか、足りない秩序が緊張を生んでいます。力を少しゆるめましょう。",
      zh: "过多的控制或过少的秩序正在制造紧绷。放松一些掌控。",
      vi: "Quá nhiều kiểm soát hoặc quá ít trật tự đang tạo căng thẳng. Hãy nới lỏng bàn tay."
    },
    a: {
      en: "Put one routine in place that supports your bigger goal.",
      ko: "더 큰 목표를 받쳐 줄 루틴 하나를 정하세요.",
      ja: "大きな目標を支える習慣をひとつ決めましょう。",
      zh: "建立一个支撑你更大目标的日常习惯。",
      vi: "Đặt một thói quen giúp đỡ mục tiêu lớn hơn của bạn."
    }
  },
  {
    id: 5, num: "V", sym: "hierophant", c1: "#fbbf24", c2: "#78350f",
    n: { en: "The Hierophant", ko: "교황", ja: "教皇", zh: "教皇", vi: "Giáo Hoàng" },
    k: {
      en: ["Tradition", "Guidance", "Learning"],
      ko: ["전통", "지도", "배움"],
      ja: ["伝統", "導き", "学び"],
      zh: ["传统", "指引", "学习"],
      vi: ["Truyền thống", "Dẫn dắt", "Học hỏi"]
    },
    u: {
      en: "Wisdom comes from a mentor, a tradition, or a trusted guide. Ask for advice.",
      ko: "멘토, 전통, 신뢰하는 안내자에게서 지혜가 옵니다. 조언을 구해 보세요.",
      ja: "メンターや伝統、信頼できる案内役から知恵が届きます。助言を求めてみましょう。",
      zh: "智慧来自导师、传统或值得信赖的引路人。去请教吧。",
      vi: "Trí tuệ đến từ một người thầy, một truyền thống hoặc người dẫn đường đáng tin. Hãy hỏi xin lời khuyên."
    },
    r: {
      en: "An old rule no longer fits you. It is time to trust your own path.",
      ko: "낡은 규칙이 더는 당신에게 맞지 않습니다. 이제 자신의 길을 믿을 때입니다.",
      ja: "古いルールはもうあなたに合いません。今こそ自分の道を信じる時です。",
      zh: "旧的规则已不再适合你。是时候相信自己的道路了。",
      vi: "Một quy tắc cũ không còn hợp với bạn. Đã đến lúc tin vào con đường riêng."
    },
    a: {
      en: "Learn one lesson from someone who has done it before.",
      ko: "먼저 해 본 사람에게서 한 가지를 배우세요.",
      ja: "先に経験した人からひとつ学びましょう。",
      zh: "向有经验的人学习一课。",
      vi: "Học một bài từ người đã làm điều đó trước bạn."
    }
  },
  {
    id: 6, num: "VI", sym: "lovers", c1: "#f472b6", c2: "#831843",
    n: { en: "The Lovers", ko: "연인", ja: "恋人", zh: "恋人", vi: "Tình Nhân" },
    k: {
      en: ["Love", "Union", "Choice"],
      ko: ["사랑", "결합", "선택"],
      ja: ["愛", "結びつき", "選択"],
      zh: ["爱情", "结合", "选择"],
      vi: ["Tình yêu", "Gắn kết", "Lựa chọn"]
    },
    u: {
      en: "A meaningful connection is deepening. Choose with your heart, not fear.",
      ko: "의미 있는 인연이 깊어집니다. 두려움이 아니라 마음으로 선택하세요.",
      ja: "大切なつながりが深まります。恐れではなく心で選びましょう。",
      zh: "一段有意义的联结正在加深。用心选择，而不是出于恐惧。",
      vi: "Một kết nối ý nghĩa đang sâu sắc hơn. Hãy chọn bằng trái tim chứ không bằng nỗi sợ."
    },
    r: {
      en: "Indecision or mixed signals ask you to clarify what you truly want.",
      ko: "망설임이나 엇갈린 신호가 당신에게 정말 원하는 게 무엇인지 묻습니다.",
      ja: "迷いやちぐはぐなサインが、本当に望むものを問いかけています。",
      zh: "犹豫或混乱的信号在提醒你厘清自己真正想要的。",
      vi: "Sự do dự hoặc tín hiệu mơ hồ đang hỏi bạn thật sự muốn điều gì."
    },
    a: {
      en: "Follow your heart in one decision today.",
      ko: "오늘 결정 하나는 마음을 따라 보세요.",
      ja: "今日の決断ひとつは心に従ってみましょう。",
      zh: "今天的一个决定，请跟随你的心。",
      vi: "Hôm nay hãy nghe theo trái tim ở một quyết định."
    }
  },
  {
    id: 7, num: "VII", sym: "chariot", c1: "#38bdf8", c2: "#0c4a6e",
    n: { en: "The Chariot", ko: "전차", ja: "戦車", zh: "战车", vi: "Cỗ Xe" },
    k: {
      en: ["Victory", "Willpower", "Direction"],
      ko: ["승리", "의지", "방향"],
      ja: ["勝利", "意志", "方向"],
      zh: ["胜利", "意志", "方向"],
      vi: ["Chiến thắng", "Ý chí", "Phương hướng"]
    },
    u: {
      en: "Momentum is on your side. Stay focused, steer steadily, and victory follows.",
      ko: "흐름이 당신 편입니다. 중심을 잡고 꾸준히 나아가면 승리가 따라옵니다.",
      ja: "流れはあなたの味方です。軸を保って進み続ければ勝利がついてきます。",
      zh: "势头正站在你这边。保持专注、稳稳掌舵，胜利就会随之而来。",
      vi: "Đà tiến đang ở phía bạn. Giữ tập trung, lái thật vững và chiến thắng sẽ theo sau."
    },
    r: {
      en: "You are pushing without direction. Stop, set a clear destination, then move.",
      ko: "방향 없이 밀어붙이고 있습니다. 멈춰서 목적지를 정한 뒤 움직이세요.",
      ja: "方向を定めずに押し進めています。止まって目的地を決めてから動きましょう。",
      zh: "你在没有方向地用力。先停下来定好目的地，再出发。",
      vi: "Bạn đang cố gắng mà không có hướng. Dừng lại, chọn đích đến rồi hãy đi."
    },
    a: {
      en: "Pick your destination and go forward with confidence.",
      ko: "목적지를 정하고 자신 있게 전진하세요.",
      ja: "目的地を決めて自信を持って前進しましょう。",
      zh: "确定你的目的地，自信地向前。",
      vi: "Chọn đích đến và tiến tới với niềm tin."
    }
  },
  {
    id: 8, num: "VIII", sym: "strength", c1: "#fb923c", c2: "#7c2d12",
    n: { en: "Strength", ko: "힘", ja: "力", zh: "力量", vi: "Sức Mạnh" },
    k: {
      en: ["Courage", "Compassion", "Inner power"],
      ko: ["용기", "자비", "내면의 힘"],
      ja: ["勇気", "思いやり", "内なる力"],
      zh: ["勇气", "慈悲", "内在力量"],
      vi: ["Can đảm", "Từ bi", "Sức mạnh nội tại"]
    },
    u: {
      en: "True strength is calm. Patience and kindness tame what force cannot.",
      ko: "진짜 힘은 고요함입니다. 인내와 다정함은 강제로 풀지 못한 것을 풀어냅니다.",
      ja: "本当の強さは静けさです。忍耐とやさしさは、力ずくで解けないものを解きます。",
      zh: "真正的力量是平静。耐心与温柔能驯服蛮力无法驯服的东西。",
      vi: "Sức mạnh thật sự là sự điềm tĩnh. Kiên nhẫn và dịu dàng thuần hóa được điều mà vũ lực không làm nổi."
    },
    r: {
      en: "You are being harder on yourself than you need. Rebuild your confidence softly.",
      ko: "필요 이상으로 자신을 몰아세우고 있습니다. 자신감을 부드럽게 다시 세우세요.",
      ja: "必要以上に自分を追い込んでいます。自信をやさしく立て直しましょう。",
      zh: "你对自己比需要的更严厉。温柔地重建你的自信。",
      vi: "Bạn đang khắt khe với bản thân hơn mức cần thiết. Hãy nhẹ nhàng xây lại tự tin."
    },
    a: {
      en: "Meet a challenge today with patience instead of force.",
      ko: "오늘의 도전은 힘이 아니라 인내로 마주해 보세요.",
      ja: "今日の挑戦は力ではなく忍耐で向き合ってみましょう。",
      zh: "今天用耐心而不是蛮力面对挑战。",
      vi: "Hôm nay hãy đối mặt thử thách bằng kiên nhẫn thay vì gắng sức."
    }
  },
  {
    id: 9, num: "IX", sym: "hermit", c1: "#a8a29e", c2: "#292524",
    n: { en: "The Hermit", ko: "은둔자", ja: "隠者", zh: "隐士", vi: "Ẩn Sĩ" },
    k: {
      en: ["Reflection", "Solitude", "Inner light"],
      ko: ["성찰", "고요", "내면의 빛"],
      ja: ["内省", "静寂", "内なる光"],
      zh: ["反思", "独处", "内在之光"],
      vi: ["Chiêm nghiệm", "Tĩnh lặng", "Ánh sáng bên trong"]
    },
    u: {
      en: "Step back and look inward. A quiet season brings the clarity you need.",
      ko: "한 걸음 물러나 안을 들여다보세요. 조용한 계절이 필요한 명료함을 가져옵니다.",
      ja: "一歩下がって内側を見つめましょう。静かな季節が必要な明晰さをもたらします。",
      zh: "退后一步，向内看。一段安静的时光会带来你需要的清晰。",
      vi: "Hãy lùi lại một bước và nhìn vào bên trong. Một mùa yên ắng mang đến sự sáng tỏ bạn cần."
    },
    r: {
      en: "Isolation has lasted long enough. Share your thoughts with someone you trust.",
      ko: "혼자만의 시간이 너무 길어졌습니다. 믿는 사람에게 생각을 나눠 보세요.",
      ja: "ひとりの時間が長すぎます。信頼できる人に思いを話してみましょう。",
      zh: "隔离已经持续得太久了。把想法分享给值得信赖的人。",
      vi: "Sự cô lập đã kéo dài đủ lâu. Hãy chia sẻ suy nghĩ với người bạn tin tưởng."
    },
    a: {
      en: "Make space for solitude to hear your own answer.",
      ko: "자신의 답을 듣기 위한 고요함을 만들어 보세요.",
      ja: "自分の答えを聞くための静けさをつくりましょう。",
      zh: "为自己留出独处的空间，听见自己的答案。",
      vi: "Tạo khoảng lặng để nghe câu trả lời của chính mình."
    }
  },
  {
    id: 10, num: "X", sym: "wheel", c1: "#a78bfa", c2: "#4c1d95",
    n: { en: "Wheel of Fortune", ko: "운명의 수레바퀴", ja: "運命の輪", zh: "命运之轮", vi: "Bánh Xe Định Mệnh" },
    k: {
      en: ["Luck", "Cycles", "Change"],
      ko: ["행운", "순환", "변화"],
      ja: ["幸運", "循環", "変化"],
      zh: ["幸运", "循环", "变化"],
      vi: ["May mắn", "Vòng tuần hoàn", "Thay đổi"]
    },
    u: {
      en: "The wheel is turning in your favor. Say yes to the unexpected.",
      ko: "수레바퀴가 당신 편으로 돌고 있습니다. 예상치 못한 일에 ‘예스’라고 말해 보세요.",
      ja: "運命の輪があなたの方へ回っています。予想外のことに「はい」と言ってみましょう。",
      zh: "命运之轮正向你转动。对意料之外的事说“好”。",
      vi: "Bánh xe đang quay về phía bạn. Hãy nói “có” với điều bất ngờ."
    },
    r: {
      en: "A repeating cycle needs you to do something differently this time.",
      ko: "반복되는 패턴은 이번에는 다르게 해 보라는 신호입니다.",
      ja: "繰り返すパターンは、今回こそ違うやり方を試すサインです。",
      zh: "重复出现的循环需要你这一次做点不同的。",
      vi: "Một vòng lặp cần bạn lần này làm khác đi."
    },
    a: {
      en: "Act quickly on a lucky opportunity this week.",
      ko: "이번 주 행운의 기회에 빠르게 움직이세요.",
      ja: "今週の幸運なチャンスには素早く動きましょう。",
      zh: "本周遇到幸运的机会要迅速行动。",
      vi: "Hành động nhanh với một cơ hội may mắn trong tuần này."
    }
  },
  {
    id: 11, num: "XI", sym: "justice", c1: "#22d3ee", c2: "#155e75",
    n: { en: "Justice", ko: "정의", ja: "正義", zh: "正义", vi: "Công Lý" },
    k: {
      en: ["Fairness", "Truth", "Balance"],
      ko: ["공정", "진실", "균형"],
      ja: ["公平", "真実", "均衡"],
      zh: ["公平", "真相", "平衡"],
      vi: ["Công bằng", "Sự thật", "Cân bằng"]
    },
    u: {
      en: "Honest choices bring lasting balance. What you have planted is being weighed.",
      ko: "정직한 선택은 오래가는 균형을 만듭니다. 뿌린 것이 저울에 오르고 있습니다.",
      ja: "誠実な選択が長続きする均衡を生みます。蒔いたものが秤に乗っています。",
      zh: "诚实的选择带来长久的平衡。你种下的正在被称量。",
      vi: "Lựa chọn trung thực mang lại cân bằng lâu dài. Điều bạn đã gieo đang được cân đo."
    },
    r: {
      en: "Look carefully at a decision or promise. Restore the balance you are avoiding.",
      ko: "결정이나 약속을 세심히 살펴보세요. 외면해 온 균형을 되찾으세요.",
      ja: "決断や約束をもう一度よく見直しましょう。避けてきた均衡を取り戻しましょう。",
      zh: "仔细看看某个决定或承诺。恢复你一直回避的平衡。",
      vi: "Hãy xem kỹ một quyết định hoặc lời hứa. Khôi phục sự cân bằng bạn đang né tránh."
    },
    a: {
      en: "Make the fair choice, even when it is the harder one.",
      ko: "더 어렵더라도 공정한 선택을 하세요.",
      ja: "難しくても公正な選択をしましょう。",
      zh: "做出公正的选择，即使它更难。",
      vi: "Hãy chọn điều công bằng, kể cả khi khó hơn."
    }
  },
  {
    id: 12, num: "XII", sym: "hanged", c1: "#818cf8", c2: "#312e81",
    n: { en: "The Hanged Man", ko: "매달린 사람", ja: "吊られた男", zh: "倒吊人", vi: "Người Treo Ngược" },
    k: {
      en: ["Pause", "Perspective", "Letting go"],
      ko: ["멈춤", "관점 전환", "내려놓기"],
      ja: ["一時停止", "視点の転換", "手放し"],
      zh: ["暂停", "转换视角", "放下"],
      vi: ["Tạm dừng", "Góc nhìn mới", "Buông bỏ"]
    },
    u: {
      en: "A pause is not a stop. Look at the situation from a new angle and the answer appears.",
      ko: "멈춤은 정지가 아닙니다. 상황을 새로운 각도에서 보면 답이 나타납니다.",
      ja: "立ち止まりは停止ではありません。新しい角度から見ると答えが現れます。",
      zh: "暂停不是停止。换一个角度看，答案就会出现。",
      vi: "Tạm dừng không phải là dừng lại. Nhìn sự việc từ góc mới và câu trả lời sẽ hiện ra."
    },
    r: {
      en: "Delaying is becoming stuck. Release what no longer serves you.",
      ko: "미루는 것이 정체로 굳어지고 있습니다. 더는 필요 없는 것을 놓아 주세요.",
      ja: "先延ばしが停滞に変わっています。もう必要のないものを手放しましょう。",
      zh: "拖延正在变成停滞。放下已经不再为你服务的东西。",
      vi: "Sự trì hoãn đang biến thành bế tắc. Hãy buông điều không còn phục vụ bạn."
    },
    a: {
      en: "Wait one day before acting on something urgent.",
      ko: "급한 일은 하루만 기다렸다가 움직여 보세요.",
      ja: "急ぎのことは一日待ってから動いてみましょう。",
      zh: "急事不妨先等一天再行动。",
      vi: "Chờ một ngày trước khi hành động với điều gấp gáp."
    }
  },
  {
    id: 13, num: "XIII", sym: "death", c1: "#94a3b8", c2: "#1e293b",
    n: { en: "Death", ko: "죽음", ja: "死神", zh: "死神", vi: "Cái Chết" },
    k: {
      en: ["Endings", "Transformation", "Rebirth"],
      ko: ["끝", "변환", "재생"],
      ja: ["終わり", "変容", "再生"],
      zh: ["结束", "蜕变", "重生"],
      vi: ["Kết thúc", "Chuyển hóa", "Tái sinh"]
    },
    u: {
      en: "Something must end so something stronger can start. Let the old season close.",
      ko: "더 강한 것이 시작되려면 무언가가 끝나야 합니다. 지난 계절을 잘 보내 주세요.",
      ja: "より強いものが始まるために、何かが終わる必要があります。前の季節を静かに見送りましょう。",
      zh: "必须有什么结束，更强的事物才能开始。让旧的季节好好落幕。",
      vi: "Một điều phải khép lại để điều mạnh mẽ hơn bắt đầu. Hãy để mùa cũ ra đi."
    },
    r: {
      en: "You are holding on to change that is already happening. Release and breathe.",
      ko: "이미 일어나고 있는 변화를 붙잡고 있습니다. 놓아주고 숨을 쉬세요.",
      ja: "すでに起きている変化にしがみついています。手放して呼吸しましょう。",
      zh: "你正抓着已经发生的改变不放。松手，深呼吸。",
      vi: "Bạn đang níu giữ một thay đổi đã và đang xảy ra. Hãy buông tay và hít thở."
    },
    a: {
      en: "Let go of one habit or worry that has run its course.",
      ko: "수명이 다한 습관이나 걱정 하나를 놓아 주세요.",
      ja: "役目を終えた習慣や心配をひとつ手放しましょう。",
      zh: "放下一个已经完成使命的习惯或担忧。",
      vi: "Buông một thói quen hoặc nỗi lo đã hết vai trò."
    }
  },
  {
    id: 14, num: "XIV", sym: "temperance", c1: "#5eead4", c2: "#134e4a",
    n: { en: "Temperance", ko: "절제", ja: "節制", zh: "节制", vi: "Tiết Chế" },
    k: {
      en: ["Balance", "Patience", "Moderation"],
      ko: ["균형", "인내", "절제"],
      ja: ["均衡", "忍耐", "節度"],
      zh: ["平衡", "耐心", "适度"],
      vi: ["Cân bằng", "Kiên nhẫn", "Chừng mực"]
    },
    u: {
      en: "Balance is your superpower. Blend patience with action, and things come together.",
      ko: "균형이 당신의 초능력입니다. 인내와 행동을 섞으면 모든 것이 맞아떨어집니다.",
      ja: "バランスがあなたの特技です。忍耐と行動を混ぜると物事が整います。",
      zh: "平衡是你的超能力。把耐心与行动调和在一起，一切都会水到渠成。",
      vi: "Cân bằng là siêu năng lực của bạn. Hòa trộn kiên nhẫn với hành động, mọi thứ sẽ vào guồng."
    },
    r: {
      en: "Excess in any direction is draining you. Return to your steady middle.",
      ko: "어느 한쪽으로 치우친 과함이 당신을 지치게 합니다. 중심으로 돌아오세요.",
      ja: "どちらかへの偏りがあなたを疲れさせています。落ち着いた真ん中へ戻りましょう。",
      zh: "任何方向的过度都在消耗你。回到稳定的中心。",
      vi: "Sự thái quá ở bất kỳ hướng nào đang làm bạn kiệt sức. Hãy trở về điểm giữa vững vàng."
    },
    a: {
      en: "Balance one part of your day today.",
      ko: "오늘 하루의 한 부분을 균형 있게 조절해 보세요.",
      ja: "今日の一日の一部分をバランスよく整えてみましょう。",
      zh: "今天平衡好一天中的某一部分。",
      vi: "Hôm nay hãy cân bằng một phần trong ngày của bạn."
    }
  },
  {
    id: 15, num: "XV", sym: "devil", c1: "#ef4444", c2: "#450a0a",
    n: { en: "The Devil", ko: "악마", ja: "悪魔", zh: "恶魔", vi: "Ác Quỷ" },
    k: {
      en: ["Attachment", "Temptation", "Shadow"],
      ko: ["집착", "유혹", "그림자"],
      ja: ["執着", "誘惑", "影"],
      zh: ["执着", "诱惑", "阴影"],
      vi: ["Bám chấp", "Cám dỗ", "Bóng tối"]
    },
    u: {
      en: "A habit or attachment is holding you back. Name it, and it loses its power.",
      ko: "습관이나 집착이 발목을 잡고 있습니다. 이름을 붙이면 힘을 잃습니다.",
      ja: "習慣や執着が足を引っ張っています。名前をつければ力は弱まります。",
      zh: "某个习惯或执着正在拖住你。叫出它的名字，它就失去力量。",
      vi: "Một thói quen hay sự bám chấp đang giữ bạn lại. Gọi tên nó, nó sẽ mất quyền lực."
    },
    r: {
      en: "You are breaking free. The chain that once held you is loosening.",
      ko: "자유를 향해 나아가고 있습니다. 한때 당신을 붙들던 사슬이 풀리고 있습니다.",
      ja: "自由へ向かっています。かつて縛っていた鎖がほどけています。",
      zh: "你正在挣脱束缚。曾经锁住你的链条正在松开。",
      vi: "Bạn đang thoát ra tự do. Sợi xích từng trói bạn đang lỏng dần."
    },
    a: {
      en: "Notice one small habit that controls you today.",
      ko: "오늘 당신을 지배하는 작은 습관 하나를 알아차려 보세요.",
      ja: "今日、あなたを支配する小さな習慣をひとつ見つけましょう。",
      zh: "今天留意一个操控你的小习惯。",
      vi: "Hôm nay hãy để ý một thói quen nhỏ đang điều khiển bạn."
    }
  },
  {
    id: 16, num: "XVI", sym: "tower", c1: "#f97316", c2: "#431407",
    n: { en: "The Tower", ko: "탑", ja: "塔", zh: "高塔", vi: "Tòa Tháp" },
    k: {
      en: ["Upheaval", "Breakthrough", "Awakening"],
      ko: ["급변", "돌파", "각성"],
      ja: ["激変", "突破口", "覚醒"],
      zh: ["剧变", "突破", "觉醒"],
      vi: ["Biến động", "Đột phá", "Thức tỉnh"]
    },
    u: {
      en: "A sudden change clears what was not built on truth. Trust the rebuild.",
      ko: "갑작스러운 변화가 진실 위에 서지 못한 것을 쓸어냅니다. 재건을 믿으세요.",
      ja: "突然の変化が真実の上に立っていないものを洗い流します。再建を信じてください。",
      zh: "突如其来的变化会清除没有建立在真相之上的东西。相信重建。",
      vi: "Thay đổi bất ngờ quét sạch những gì không đứng trên sự thật. Hãy tin vào sự tái thiết."
    },
    r: {
      en: "You sense a shake-up coming. Move early and let go of the fragile.",
      ko: "곧 흔들림이 올 것을 감지하고 있습니다. 먼저 움직여 연약한 것을 놓아주세요.",
      ja: "揺らぎが来るのを感じ取っています。早めに動き、もろいものを手放しましょう。",
      zh: "你感觉到震动即将到来。提早行动，放下脆弱的部分。",
      vi: "Bạn cảm nhận được cơn chấn động sắp tới. Hãy hành động sớm và buông những gì mong manh."
    },
    a: {
      en: "Simplify one thing before it breaks on its own.",
      ko: "저절로 무너지기 전에 하나를 단순하게 정리하세요.",
      ja: "自然に崩れる前に、ひとつをシンプルにしましょう。",
      zh: "在它自行崩塌之前，先简化一件事。",
      vi: "Đơn giản hóa một điều trước khi nó tự sụp."
    }
  },
  {
    id: 17, num: "XVII", sym: "star", c1: "#67e8f9", c2: "#1e3a8a",
    n: { en: "The Star", ko: "별", ja: "星", zh: "星星", vi: "Ngôi Sao" },
    k: {
      en: ["Hope", "Renewal", "Healing"],
      ko: ["희망", "재생", "치유"],
      ja: ["希望", "再生", "癒し"],
      zh: ["希望", "更新", "疗愈"],
      vi: ["Hy vọng", "Tái sinh", "Chữa lành"]
    },
    u: {
      en: "After the storm comes calm. Hope returns, and healing is on its way.",
      ko: "폭풍 뒤에 고요가 옵니다. 희망이 돌아오고 치유가 찾아옵니다.",
      ja: "嵐の後に静けさが訪れます。希望が戻り、癒しが近づいています。",
      zh: "风暴之后是宁静。希望回归，疗愈正在路上。",
      vi: "Sau cơn bão là sự yên bình. Hy vọng trở lại và sự chữa lành đang đến."
    },
    r: {
      en: "You are doubting your own light. Be kinder to yourself than yesterday.",
      ko: "자신의 빛을 의심하고 있습니다. 어제보다 자신에게 더 다정하게 대해 주세요.",
      ja: "自分の光を疑っています。昨日より自分にやさしくしてみましょう。",
      zh: "你在怀疑自己的光。比昨天更善待自己一些。",
      vi: "Bạn đang nghi ngờ ánh sáng của chính mình. Hãy dịu dàng với bản thân hơn hôm qua."
    },
    a: {
      en: "Write down one hope for the year ahead.",
      ko: "다가올 한 해의 소망 하나를 적어 보세요.",
      ja: "これからの一年への願いをひとつ書き留めましょう。",
      zh: "写下对未来一年的一个愿望。",
      vi: "Viết ra một niềm hy vọng cho năm tới."
    }
  },
  {
    id: 18, num: "XVIII", sym: "moon", c1: "#c4b5fd", c2: "#1e1b4b",
    n: { en: "The Moon", ko: "달", ja: "月", zh: "月亮", vi: "Mặt Trăng" },
    k: {
      en: ["Dreams", "Intuition", "Illusion"],
      ko: ["꿈", "직관", "환상"],
      ja: ["夢", "直感", "幻想"],
      zh: ["梦境", "直觉", "幻象"],
      vi: ["Giấc mơ", "Trực giác", "Ảo ảnh"]
    },
    u: {
      en: "Not everything is as it seems. Walk slowly and trust your deeper instincts.",
      ko: "모든 것이 보이는 대로가 아닙니다. 천천히 걷고 더 깊은 직감을 믿으세요.",
      ja: "すべてが見えるとおりとは限りません。ゆっくり歩み、深い直感を信じましょう。",
      zh: "并非一切都如表面所示。慢慢走，相信更深层的直觉。",
      vi: "Không phải mọi thứ đều như vẻ bề ngoài. Hãy bước thật chậm và tin vào trực giác sâu sắc."
    },
    r: {
      en: "Confusion is clearing. A truth you avoided is finally visible.",
      ko: "혼란이 걷히고 있습니다. 외면했던 진실이 마침내 보입니다.",
      ja: "混乱が晴れていきます。避けてきた真実がついに見えてきます。",
      zh: "迷雾正在散去。你一直回避的真相终于显现。",
      vi: "Sự mơ hồ đang tan. Một sự thật bạn né tránh cuối cùng đã hiện ra."
    },
    a: {
      en: "Trust your gut on one thing you have been doubting.",
      ko: "의심해 온 한 가지에 대해 직감을 믿어 보세요.",
      ja: "疑っていたことのひとつで直感を信じてみましょう。",
      zh: "在一件一直怀疑的事上，相信你的直觉。",
      vi: "Tin vào linh cảm của bạn ở một điều bạn đang nghi ngờ."
    }
  },
  {
    id: 19, num: "XIX", sym: "sun", c1: "#fde047", c2: "#b45309",
    n: { en: "The Sun", ko: "태양", ja: "太陽", zh: "太阳", vi: "Mặt Trời" },
    k: {
      en: ["Joy", "Success", "Vitality"],
      ko: ["기쁨", "성공", "활력"],
      ja: ["喜び", "成功", "活力"],
      zh: ["喜悦", "成功", "活力"],
      vi: ["Niềm vui", "Thành công", "Sức sống"]
    },
    u: {
      en: "Warmth and success are shining on you. Celebrate and share your light.",
      ko: "따스함과 성공이 당신을 비춥니다. 축하하고 당신의 빛을 나누세요.",
      ja: "暖かさと成功があなたを照らします。お祝いして、自分の光を分かち合いましょう。",
      zh: "温暖与成功正照耀着你。庆祝吧，分享你的光。",
      vi: "Sự ấm áp và thành công đang chiếu lên bạn. Hãy ăn mừng và chia sẻ ánh sáng của mình."
    },
    r: {
      en: "A cloud is passing over your joy. Look for the small good things today.",
      ko: "기쁨 위로 작은 구름이 지나갑니다. 오늘의 작은 좋은 것들을 찾아보세요.",
      ja: "喜びの上を小さな雲がよぎります。今日の小さな幸せを探してみましょう。",
      zh: "一朵云正飘过你的喜悦。今天去寻找那些小小的美好。",
      vi: "Một đám mây nhỏ đang trôi qua niềm vui của bạn. Hãy tìm những điều tốt đẹp nhỏ bé hôm nay."
    },
    a: {
      en: "Do one thing today that makes you genuinely smile.",
      ko: "오늘 진심으로 웃게 되는 일 하나를 해 보세요.",
      ja: "今日、心から笑えることをひとつしてみましょう。",
      zh: "今天做一件让你真心微笑的事。",
      vi: "Hôm nay làm một điều khiến bạn thực sự mỉm cười."
    }
  },
  {
    id: 20, num: "XX", sym: "judgement", c1: "#fb7185", c2: "#4c0519",
    n: { en: "Judgement", ko: "심판", ja: "審判", zh: "审判", vi: "Sự Phán Xét" },
    k: {
      en: ["Awakening", "Calling", "Renewal"],
      ko: ["각성", "소명", "부활"],
      ja: ["覚醒", "使命", "復活"],
      zh: ["觉醒", "召唤", "复兴"],
      vi: ["Thức tỉnh", "Tiếng gọi", "Đổi mới"]
    },
    u: {
      en: "A wake-up call is inviting you to a bigger life. Answer it honestly.",
      ko: "각성의 부름이 더 큰 삶으로 당신을 초대합니다. 정직하게 응답하세요.",
      ja: "目覚めの呼び声が、より大きな人生へとあなたを誘っています。誠実に応えましょう。",
      zh: "觉醒的呼唤正邀请你走向更广阔的人生。诚实地回应它。",
      vi: "Một tiếng gọi thức tỉnh đang mời bạn đến với cuộc đời rộng lớn hơn. Hãy thành thật đáp lời."
    },
    r: {
      en: "Self-judgment is holding you back. Forgive yourself and move forward.",
      ko: "자기 비판이 발목을 잡습니다. 자신을 용서하고 앞으로 나아가세요.",
      ja: "自己批判が足を引っ張っています。自分を許して前に進みましょう。",
      zh: "自我批判正在拖住你。原谅自己，继续前行。",
      vi: "Sự tự phán xét đang kéo bạn lại. Hãy tha thứ cho bản thân và tiến lên."
    },
    a: {
      en: "Forgive yourself for one thing from the past.",
      ko: "과거의 한 가지는 스스로 용서해 주세요.",
      ja: "過去のことをひとつ、自分で許してみましょう。",
      zh: "原谅自己过去的一件事。",
      vi: "Hãy tha thứ cho bản thân về một điều trong quá khứ."
    }
  },
  {
    id: 21, num: "XXI", sym: "world", c1: "#5eead4", c2: "#0f766e",
    n: { en: "The World", ko: "세계", ja: "世界", zh: "世界", vi: "Thế Giới" },
    k: {
      en: ["Completion", "Wholeness", "Fulfillment"],
      ko: ["완성", "온전함", "성취"],
      ja: ["完成", "全体性", "成就"],
      zh: ["完成", "完整", "圆满"],
      vi: ["Hoàn tất", "Trọn vẹn", "Viên mãn"]
    },
    u: {
      en: "A cycle is complete. Celebrate the journey and prepare for a new horizon.",
      ko: "한 주기가 완성됐습니다. 여정을 축하하고 새로운 지평을 준비하세요.",
      ja: "ひとつの周期が完成しました。旅を祝い、新しい地平を準備しましょう。",
      zh: "一个周期已经完成。庆祝这段旅程，准备迎接新的地平线。",
      vi: "Một vòng tuần hoàn đã khép lại. Hãy ăn mừng hành trình và chuẩn bị cho chân trời mới."
    },
    r: {
      en: "The last 5% is waiting. Finish what you started before moving on.",
      ko: "마지막 5%가 기다리고 있습니다. 다음으로 가기 전에 시작한 일을 끝내세요.",
      ja: "残り5%が待っています。次へ進む前に始めたことを終わらせましょう。",
      zh: "最后的 5% 还在等待。先完成已经开始的事，再前往下一站。",
      vi: "5% cuối cùng đang chờ. Hoàn thành điều đã bắt đầu trước khi đi tiếp."
    },
    a: {
      en: "Finish one thing you are proud of this week.",
      ko: "이번 주 자부심을 느낄 만한 일 하나를 마무리하세요.",
      ja: "今週、誇れることをひとつ仕上げましょう。",
      zh: "本周完成一件让你自豪的事。",
      vi: "Hoàn thành một điều bạn tự hào trong tuần này."
    }
  }
];
