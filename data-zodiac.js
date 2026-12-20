/* Mystic 2027 — 12 zodiac signs, lucky colors, monthly energy and 2027 forecasts (5 languages) */
window.ZODIAC_COLORS = {
  crimson:  { hex: "#e63946", en: "Crimson",       ko: "크림슨",      ja: "クリムゾン",     zh: "深红",     vi: "Đỏ thắm" },
  gold:     { hex: "#f5c451", en: "Sun Gold",      ko: "선 골드",     ja: "サンゴールド",   zh: "日光金",   vi: "Vàng nắng" },
  ivory:    { hex: "#fff4e0", en: "Ivory",         ko: "아이보리",    ja: "アイボリー",     zh: "象牙白",   vi: "Trắng ngà" },
  emerald:  { hex: "#2f9e6f", en: "Emerald",       ko: "에메랄드",    ja: "エメラルド",     zh: "祖母绿",   vi: "Xanh lục bảo" },
  champagne:{ hex: "#e8d3a2", en: "Champagne",     ko: "샴페인",      ja: "シャンパン",     zh: "香槟金",   vi: "Sâm panh" },
  forest:   { hex: "#1f5c3f", en: "Forest Green",  ko: "포레스트 그린", ja: "フォレストグリーン", zh: "森林绿", vi: "Xanh rừng" },
  aqua:     { hex: "#38bdf8", en: "Aqua Blue",     ko: "아쿠아 블루", ja: "アクアブルー",   zh: "水蓝",     vi: "Xanh nước" },
  silver:   { hex: "#cbd5e1", en: "Silver",        ko: "실버",        ja: "シルバー",       zh: "银色",     vi: "Bạc" },
  lavender: { hex: "#b9a7f5", en: "Lavender",      ko: "라벤더",      ja: "ラベンダー",     zh: "薰衣草紫", vi: "Oải hương" },
  pearl:    { hex: "#f3e8ee", en: "Pearl",         ko: "펄",          ja: "パール",         zh: "珍珠白",   vi: "Trắng ngọc trai" },
  navy:     { hex: "#1e3a8a", en: "Navy",          ko: "네이비",      ja: "ネイビー",       zh: "藏青",     vi: "Xanh navy" },
  rose:     { hex: "#f472b6", en: "Rose Pink",     ko: "로즈 핑크",   ja: "ローズピンク",   zh: "玫瑰粉",   vi: "Hồng phấn" },
  sage:     { hex: "#9caf88", en: "Sage",          ko: "세이지",      ja: "セージ",         zh: "鼠尾草绿", vi: "Xanh xô thơm" },
  teal:     { hex: "#2dd4bf", en: "Teal",          ko: "틸",          ja: "ティール",       zh: "青绿",     vi: "Xanh két" },
  violet:   { hex: "#8b5cf6", en: "Violet",        ko: "바이올렛",    ja: "バイオレット",   zh: "紫罗兰",   vi: "Tím" },
  amber:    { hex: "#f59e0b", en: "Amber",         ko: "앰버",        ja: "アンバー",       zh: "琥珀",     vi: "Hổ phách" },
  blush:    { hex: "#f9a8b8", en: "Blush",         ko: "블러시",      ja: "ブラッシュ",     zh: "腮红粉",   vi: "Hồng má" },
  charcoal: { hex: "#4b5563", en: "Charcoal",      ko: "차콜",        ja: "チャコール",     zh: "炭灰",     vi: "Xám than" },
  coral:    { hex: "#ff7f6a", en: "Coral",         ko: "코랄",        ja: "コーラル",       zh: "珊瑚",     vi: "San hô" }
};

window.ZODIAC_SIGNS = [
  {
    glyph: "♈", el: "fire", colors: ["crimson", "gold", "ivory"], nums: [1, 9, 21],
    energy: [78, 62, 84, 70, 88, 66, 74, 60, 90, 82, 68, 76],
    name: { en: "Aries", ko: "양자리", ja: "牡羊座", zh: "白羊座", vi: "Bạch Dương" },
    dates: { en: "Mar 21 – Apr 19", ko: "3월 21일 – 4월 19일", ja: "3月21日 – 4月19日", zh: "3月21日 – 4月19日", vi: "21/3 – 19/4" },
    head: {
      en: "The year you start boldly — and finally finish.",
      ko: "과감하게 시작하고, 마침내 끝내는 해.",
      ja: "大胆に始めて、最後までやり遂げる年。",
      zh: "大胆启程、终于收尾的一年。",
      vi: "Năm bạn khởi đầu táo bạo — và cuối cùng cũng hoàn thành."
    },
    advice: {
      en: "Saturn in your sign asks for patience, while Uranus in Gemini sharpens your ideas. Choose one big goal and let steady discipline carry it across the finish line.",
      ko: "양자리의 토성은 인내를 요구하고, 쌍둥이자리의 천왕성은 아이디어를 날카롭게 다듬어 줍니다. 큰 목표 하나를 고르고 꾸준한 규율로 결승선까지 밀고 나가세요.",
      ja: "牡羊座の土星は忍耐を求め、双子座の天王星はアイデアを研ぎ澄まします。大きな目標をひとつ選び、着実な規律でゴールまで運びましょう。",
      zh: "白羊座的土星要求耐心，双子座的天王星让你的想法更锐利。选定一个宏大的目标，用稳定的自律把它送过终点线。",
      vi: "Thổ Tinh trong cung của bạn đòi hỏi sự kiên nhẫn, còn Thiên Vương Tinh ở Song Tử mài sắc ý tưởng của bạn. Hãy chọn một mục tiêu lớn và để kỷ luật vững vàng đưa bạn về đích."
    },
    love: {
      en: "Honest words deepen a bond; single Aries meets someone through a new routine.",
      ko: "솔직한 한마디가 관계를 깊게 합니다. 솔로라면 새로운 루틴에서 인연을 만나요.",
      ja: "正直な言葉が絆を深めます。シングルは新しい習慣の中で出会いが。",
      zh: "坦诚的话语加深感情；单身的白羊会在新的日常里遇见某人。",
      vi: "Lời nói chân thành làm sâu sắc thêm một mối quan hệ; Bạch Dương độc thân sẽ gặp ai đó qua một thói quen mới."
    },
    career: {
      en: "Your initiative is noticed — lead a project, but delegate the details.",
      ko: "당신의 추진력이 눈에 띕니다 — 프로젝트를 이끌되 세부는 맡기세요.",
      ja: "あなたの行動力が注目されます — プロジェクトを率い、細部は任せましょう。",
      zh: "你的主动性被看见了——带头做一个项目，但把细节交给别人。",
      vi: "Sự chủ động của bạn được chú ý — hãy dẫn dắt một dự án, nhưng giao chi tiết cho người khác."
    },
    wealth: {
      en: "A disciplined savings plan beats a risky shortcut this year.",
      ko: "올해는 과감한 요행보다 규율 있는 저축 계획이 이깁니다.",
      ja: "今年は危険な近道より、規律ある貯蓄プランが勝ちます。",
      zh: "今年有纪律的储蓄计划胜过冒险的捷径。",
      vi: "Một kế hoạch tiết kiệm kỷ luật thắng lối tắt mạo hiểm trong năm nay."
    }
  },
  {
    glyph: "♉", el: "earth", colors: ["emerald", "champagne", "forest"], nums: [2, 6, 15],
    energy: [64, 70, 76, 82, 71, 85, 90, 74, 68, 80, 88, 72],
    name: { en: "Taurus", ko: "황소자리", ja: "おうし座", zh: "金牛座", vi: "Kim Ngưu" },
    dates: { en: "Apr 20 – May 20", ko: "4월 20일 – 5월 20일", ja: "4月20日 – 5月20日", zh: "4月20日 – 5月20日", vi: "20/4 – 20/5" },
    head: {
      en: "Slow, steady growth that actually lasts.",
      ko: "느리지만 확실하게, 오래가는 성장.",
      ja: "ゆっくり、確実に、長く続く成長。",
      zh: "缓慢而稳健、真正持久的成长。",
      vi: "Tăng trưởng chậm mà chắc, thực sự bền lâu."
    },
    advice: {
      en: "Jupiter visits your comfort-and-home zone until late July — invest in your base, your space, and the people who make you feel safe. Say no to rushed offers.",
      ko: "7월 말까지 목성이 안식과 가정의 영역을 지켜 줍니다 — 생활의 기반, 공간, 편안함을 주는 사람들에게 투자하세요. 서두르는 제안은 정중히 거절하세요.",
      ja: "7月下旬まで木星が安心と家庭の領域を巡ります — 暮らしの基盤、住まい、安心させてくれる人に投資を。慌てた提案は丁寧に断りましょう。",
      zh: "7 月下旬之前，木星行经你的舒适与家庭领域——投资你的根基、居所，以及让你感到安心的人。对仓促的提议说不。",
      vi: "Mộc Tinh ghé thăm vùng an toàn và gia đình của bạn đến cuối tháng 7 — hãy đầu tư vào nền tảng, không gian sống và những người khiến bạn thấy an tâm. Nói không với những lời mời gấp gáp."
    },
    love: {
      en: "Comfort and consistency draw the right person closer.",
      ko: "편안함과 한결같음이 맞는 사람을 가까이 끌어옵니다.",
      ja: "心地よさと一貫性が、ふさわしい人を引き寄せます。",
      zh: "安心与始终如一，会把对的人拉近。",
      vi: "Sự thoải mái và ổn định kéo đúng người lại gần bạn hơn."
    },
    career: {
      en: "Quiet, reliable work gets rewarded with a bigger role.",
      ko: "묵묵하고 믿음직한 일이 더 큰 역할로 보상받습니다.",
      ja: "静かで頼れる仕事が、より大きな役割で報われます。",
      zh: "安静可靠的工作会换来更大的角色。",
      vi: "Công việc âm thầm, đáng tin cậy sẽ được đền đáp bằng một vai trò lớn hơn."
    },
    wealth: {
      en: "Steady saving and a small upgrade at home pay off.",
      ko: "꾸준한 저축과 집 안의 작은 업그레이드가 빛을 발합니다.",
      ja: "着実な貯蓄と家の小さなアップグレードが実を結びます。",
      zh: "稳定储蓄加上家中一处小升级，都会见效。",
      vi: "Tiết kiệm đều đặn và một nâng cấp nhỏ cho ngôi nhà sẽ sinh lời."
    }
  },
  {
    glyph: "♊", el: "air", colors: ["aqua", "silver", "lavender"], nums: [3, 5, 14],
    energy: [68, 74, 80, 62, 86, 78, 84, 72, 66, 90, 76, 82],
    name: { en: "Gemini", ko: "쌍둥이자리", ja: "ふたご座", zh: "双子座", vi: "Song Tử" },
    dates: { en: "May 21 – Jun 20", ko: "5월 21일 – 6월 20일", ja: "5月21日 – 6月20日", zh: "5月21日 – 6月20日", vi: "21/5 – 20/6" },
    head: {
      en: "Ideas, connections, and a refreshed identity.",
      ko: "아이디어, 인연, 그리고 새로워지는 나.",
      ja: "アイデア、つながり、そして新しくなる自分。",
      zh: "想法、人脉，以及焕然一新的自我。",
      vi: "Ý tưởng, kết nối và một bản thân mới mẻ."
    },
    advice: {
      en: "Uranus in your sign turns life into a series of exciting plot twists, and Jupiter in Leo boosts your voice in late spring. Say yes to learning and share what you know.",
      ko: "쌍둥이자리의 천왕성은 삶을 흥미로운 반전의 연속으로 만들고, 사자자리의 목성은 늦봄에 당신의 목소리를 키워 줍니다. 배움에 ‘예스’하고 아는 것을 나누세요.",
      ja: "双子座の天王星が人生をワクワクする展開の連続に変え、獅子座の木星が春の終わりにあなたの声を後押しします。学びに「はい」と言い、知っていることを分かち合いましょう。",
      zh: "双子座的天王星把生活变成一连串精彩的剧情反转，狮子座的木星在春末放大你的声音。对学习说好，并分享你所知道的。",
      vi: "Thiên Vương Tinh trong cung của bạn biến cuộc sống thành chuỗi tình tiết thú vị, còn Mộc Tinh ở Sư Tử tiếp thêm tiếng nói cho bạn vào cuối xuân. Hãy nói có với việc học và chia sẻ điều bạn biết."
    },
    love: {
      en: "Playful conversation turns into something real.",
      ko: "유쾌한 대화가 진짜 인연으로 이어집니다.",
      ja: "楽しい会話が本物の縁に変わります。",
      zh: "轻松的对话会变成真实的关系。",
      vi: "Cuộc trò chuyện vui vẻ sẽ biến thành điều gì đó thật sự."
    },
    career: {
      en: "A new skill or side project opens an unexpected door.",
      ko: "새로운 기술이나 사이드 프로젝트가 뜻밖의 문을 엽니다.",
      ja: "新しいスキルや副業が思いがけない扉を開きます。",
      zh: "一项新技能或副业会打开意想不到的门。",
      vi: "Một kỹ năng mới hoặc dự án phụ mở ra cánh cửa bất ngờ."
    },
    wealth: {
      en: "Multiple small streams add up — track them.",
      ko: "작은 수입원 여러 개가 모입니다 — 꼼꼼히 기록하세요.",
      ja: "小さな収入源の複数化が効きます — 記録を忘れずに。",
      zh: "多条小收入相加才可观——记得记录。",
      vi: "Nhiều nguồn thu nhỏ cộng lại mới đáng kể — hãy theo dõi chúng."
    }
  },
  {
    glyph: "♋", el: "water", colors: ["pearl", "navy", "rose"], nums: [2, 7, 25],
    energy: [72, 78, 66, 74, 82, 70, 64, 86, 78, 68, 84, 90],
    name: { en: "Cancer", ko: "게자리", ja: "かに座", zh: "巨蟹座", vi: "Cự Giải" },
    dates: { en: "Jun 21 – Jul 22", ko: "6월 21일 – 7월 22일", ja: "6月21日 – 7月22日", zh: "6月21日 – 7月22日", vi: "21/6 – 22/7" },
    head: {
      en: "Home, security, and heart-led courage.",
      ko: "가정, 안정, 그리고 마음이 이끄는 용기.",
      ja: "家、安心、そして心が導く勇気。",
      zh: "家庭、安全感，以及由心而生的勇气。",
      vi: "Gia đình, sự an toàn và lòng can đảm theo trái tim."
    },
    advice: {
      en: "This year rewards inner work: set boundaries, nest a little deeper, and let your intuition choose your circle. A money conversation you have been avoiding clears the air.",
      ko: "올해는 내면의 작업에 보상이 따릅니다. 경계를 세우고 조금 더 아늑하게 둥지를 틀며, 직관으로 당신의 사람들을 고르세요. 미뤄 온 돈 이야기가 공기를 맑게 해 줍니다.",
      ja: "今年は内面の仕事に報いがあります。境界を引き、少し深く巣を作り、直感で人の輪を選びましょう。避けてきたお金の話が空気を澄ませてくれます。",
      zh: "今年犒赏内在的功课：划清界限，筑深自己的巢，让直觉挑选你的圈子。一场你一直回避的金钱对话会让空气变清。",
      vi: "Năm nay tưởng thưởng công việc nội tâm: hãy đặt ranh giới, làm tổ sâu hơn và để trực giác chọn vòng tròn của bạn. Một cuộc trò chuyện về tiền bạc bạn né tránh sẽ làm không khí trong lành hơn."
    },
    love: {
      en: "A heartfelt talk brings you closer than gifts ever could.",
      ko: "진심을 담은 대화가 어떤 선물보다 가깝게 합니다.",
      ja: "心からの会話が、どんな贈り物よりも二人を近づけます。",
      zh: "一次真心的谈话比任何礼物都更拉近距离。",
      vi: "Một cuộc trò chuyện từ trái tim đưa hai người gần nhau hơn mọi món quà."
    },
    career: {
      en: "Trust your instincts about a team or a new offer.",
      ko: "팀이나 새 제안에 대한 직감을 믿으세요.",
      ja: "チームや新しい提案についての直感を信じて。",
      zh: "相信你对团队或新提议的直觉。",
      vi: "Hãy tin vào linh cảm của bạn về một đội nhóm hoặc lời đề nghị mới."
    },
    wealth: {
      en: "Review subscriptions and you will find easy savings.",
      ko: "구독 서비스를 점검하면 쉬운 절약이 보입니다.",
      ja: "サブスクを見直すと、簡単な節約が見つかります。",
      zh: "检查一下订阅服务，你会发现轻松的节省。",
      vi: "Rà soát các gói đăng ký và bạn sẽ thấy những khoản tiết kiệm dễ dàng."
    }
  },
  {
    glyph: "♌", el: "fire", colors: ["gold", "crimson", "amber"], nums: [1, 5, 19],
    energy: [82, 76, 88, 90, 74, 80, 92, 84, 70, 78, 86, 96],
    name: { en: "Leo", ko: "사자자리", ja: "しし座", zh: "狮子座", vi: "Sư Tử" },
    dates: { en: "Jul 23 – Aug 22", ko: "7월 23일 – 8월 22일", ja: "7月23日 – 8月22日", zh: "7月23日 – 8月22日", vi: "23/7 – 22/8" },
    head: {
      en: "Your spotlight season — Jupiter is on your side.",
      ko: "당신의 스포트라이트 시즌 — 목성이 편입니다.",
      ja: "あなたのスポットライトの季節 — 木星が味方です。",
      zh: "属于你的高光季节——木星站在你这边。",
      vi: "Mùa tỏa sáng của bạn — Mộc Tinh đứng về phía bạn."
    },
    advice: {
      en: "Jupiter in Leo until late July is one of the luckiest transits you will have in years: travel, create, and put your name on something. Around late July, shift into planning mode for a new work chapter.",
      ko: "7월 말까지 사자자리에 머무는 목성은 몇 년에 한 번 오는 큰 행운입니다. 여행하고, 창작하고, 당신의 이름을 걸어 보세요. 7월 말부터는 새 커리어 장을 위한 계획 모드로 전환하세요.",
      ja: "7月下旬まで獅子座を巡る木星は、数年でいちばんの幸運の配置。旅をし、創り、自分の名を作品に刻みましょう。7月下旬からは新しい仕事の章へ向けた計画モードに切り替えて。",
      zh: "直到 7 月下旬，木星在狮子座是几年难遇的幸运行运：去旅行、去创作、把名字署在作品上。7 月下旬起，转为新事业篇章的规划模式。",
      vi: "Mộc Tinh ở Sư Tử đến cuối tháng 7 là một trong những vận may hiếm có: hãy đi đó đây, sáng tạo và đặt tên mình lên một tác phẩm. Từ cuối tháng 7, chuyển sang lập kế hoạch cho chương mới trong sự nghiệp."
    },
    love: {
      en: "Warmth and confidence make you magnetic; a golden summer awaits.",
      ko: "따스함과 자신감이 사람을 끌어당깁니다. 황금빛 여름이 기다려요.",
      ja: "温かさと自信が人を惹きつけます。黄金の夏が待っています。",
      zh: "温暖与自信让你充满魅力；金色的夏天在等你。",
      vi: "Sự ấm áp và tự tin khiến bạn cuốn hút; một mùa hè vàng đang chờ."
    },
    career: {
      en: "Take the stage — a promotion or creative opportunity is within reach.",
      ko: "무대에 오르세요 — 승진이나 창작 기회가 손 닿는 곳에 있습니다.",
      ja: "舞台へ — 昇進や創作のチャンスが手の届くところに。",
      zh: "登上舞台——晋升或创作机会就在手边。",
      vi: "Hãy bước lên sân khấu — cơ hội thăng chức hoặc sáng tạo đang trong tầm tay."
    },
    wealth: {
      en: "Generosity is lucky, but set a budget before you celebrate.",
      ko: "베풂이 행운을 부르지만, 축하 전에 예산부터 정하세요.",
      ja: "気前の良さは幸運を呼びますが、お祝いの前に予算を決めて。",
      zh: "慷慨会带来好运，但庆祝之前先定预算。",
      vi: "Hào phóng mang lại may mắn, nhưng hãy đặt ngân sách trước khi ăn mừng."
    }
  },
  {
    glyph: "♍", el: "earth", colors: ["emerald", "ivory", "sage"], nums: [4, 5, 16],
    energy: [70, 66, 78, 72, 80, 76, 68, 88, 84, 78, 90, 86],
    name: { en: "Virgo", ko: "처녀자리", ja: "おとめ座", zh: "处女座", vi: "Xử Nữ" },
    dates: { en: "Aug 23 – Sep 22", ko: "8월 23일 – 9월 22일", ja: "8月23日 – 9月22日", zh: "8月23日 – 9月22日", vi: "23/8 – 22/9" },
    head: {
      en: "Refine, organize, and level up.",
      ko: "다듬고, 정리하고, 한 단계 올라서기.",
      ja: "磨き、整え、レベルアップする年。",
      zh: "精修、整理、再上一层楼。",
      vi: "Tinh chỉnh, sắp xếp và nâng cấp bản thân."
    },
    advice: {
      en: "After July 26, Jupiter enters Virgo and expands your confidence, health, and opportunities for the next year. Clean up your routines now so you can welcome the bounty.",
      ko: "7월 26일 이후 목성이 처녀자리에 들어와 자신감, 건강, 기회를 한 해 동안 넓혀 줍니다. 그 풍요를 맞이할 수 있게 지금 루틴을 정리하세요.",
      ja: "7月26日以降、木星が乙女座に入り、自信・健康・機会を一年間広げてくれます。その豊かさを迎えられるよう、今のうちに習慣を整えましょう。",
      zh: "7 月 26 日之后，木星进入处女座，在未来一年扩大你的自信、健康与机会。现在整理好日常习惯，好迎接这份丰盛。",
      vi: "Sau ngày 26 tháng 7, Mộc Tinh vào Xử Nữ và mở rộng tự tin, sức khỏe cùng cơ hội của bạn trong cả năm. Hãy sắp xếp lại thói quen ngay bây giờ để đón lấy sự dồi dào."
    },
    love: {
      en: "Small acts of care speak louder than grand speeches.",
      ko: "작은 배려가 거창한 말보다 크게 들립니다.",
      ja: "小さな気遣いが、大げさな言葉より大きく響きます。",
      zh: "小小的关怀胜过盛大的言辞。",
      vi: "Những cử chỉ quan tâm nhỏ nói to hơn mọi lời hoa mỹ."
    },
    career: {
      en: "Your precision is your superpower — a detail others miss becomes your win.",
      ko: "정교함이 당신의 초능력입니다 — 남들이 놓친 디테일이 승리가 됩니다.",
      ja: "精密さがあなたの武器 — 人が見逃す細部が勝利になります。",
      zh: "精确是你的超能力——别人错过的细节就是你的胜利。",
      vi: "Sự tỉ mỉ là siêu năng lực của bạn — chi tiết người khác bỏ lỡ sẽ là chiến thắng của bạn."
    },
    wealth: {
      en: "A careful budget review reveals money you forgot you had.",
      ko: "꼼꼼한 가계 점검에서 잊고 있던 돈을 찾습니다.",
      ja: "丁寧な家計の見直しで、忘れていたお金が見つかります。",
      zh: "仔细检视预算，会发现你忘记自己拥有的钱。",
      vi: "Xem lại ngân sách kỹ lưỡng sẽ lộ ra khoản tiền bạn quên mình đang có."
    }
  },
  {
    glyph: "♎", el: "air", colors: ["rose", "lavender", "ivory"], nums: [6, 7, 15],
    energy: [74, 70, 82, 76, 86, 72, 78, 68, 84, 80, 88, 92],
    name: { en: "Libra", ko: "천칭자리", ja: "てんびん座", zh: "天秤座", vi: "Thiên Bình" },
    dates: { en: "Sep 23 – Oct 22", ko: "9월 23일 – 10월 22일", ja: "9月23日 – 10月22日", zh: "9月23日 – 10月22日", vi: "23/9 – 22/10" },
    head: {
      en: "Balance, beauty, and bold decisions.",
      ko: "균형, 아름다움, 그리고 과감한 결정.",
      ja: "バランス、美しさ、そして大胆な決断。",
      zh: "平衡、美感，以及果敢的决定。",
      vi: "Cân bằng, cái đẹp và những quyết định táo bạo."
    },
    advice: {
      en: "Jupiter in Leo makes this a joyful year for friendship, community, and creative collaborations. Stop waiting for perfect — choose what feels fair and beautiful, and move.",
      ko: "사자자리의 목성이 우정, 공동체, 창작 협업에 기쁨을 더하는 해입니다. 완벽을 기다리지 말고, 공정하고 아름답게 느껴지는 것을 고르고 움직이세요.",
      ja: "獅子座の木星が、友情・コミュニティ・創作の協働に喜びをもたらす年です。完璧を待たず、公正で美しいと感じるものを選んで動きましょう。",
      zh: "狮子座的木星让这一年成为友谊、社群与创意合作充满欢乐的一年。不要再等完美——选择公正而美好的，然后行动。",
      vi: "Mộc Tinh ở Sư Tử làm năm nay tràn đầy niềm vui cho tình bạn, cộng đồng và hợp tác sáng tạo. Đừng chờ sự hoàn hảo — hãy chọn điều công bằng và đẹp đẽ rồi tiến bước."
    },
    love: {
      en: "A partnership gets a fresh, graceful rhythm.",
      ko: "관계에 새롭고 우아한 리듬이 생깁니다.",
      ja: "パートナーシップに爽やかで優雅なリズムが生まれます。",
      zh: "伴侣关系迎来清新优雅的新节奏。",
      vi: "Một mối quan hệ có được nhịp điệu mới duyên dáng."
    },
    career: {
      en: "Collaboration brings more than going it alone.",
      ko: "혼자보다 협업이 더 큰 것을 가져옵니다.",
      ja: "ひとりで進むより協力が大きな成果を生みます。",
      zh: "合作带来的比单打独斗更多。",
      vi: "Hợp tác mang lại nhiều hơn là làm một mình."
    },
    wealth: {
      en: "Spend on quality, not quantity — and save the rest.",
      ko: "양보다 질에 쓰고, 나머지는 저축하세요.",
      ja: "量より質にお金を使い、残りは貯めましょう。",
      zh: "重质不重量地消费——剩下的存起来。",
      vi: "Hãy chi cho chất lượng, không phải số lượng — và tiết kiệm phần còn lại."
    }
  },
  {
    glyph: "♏", el: "water", colors: ["crimson", "navy", "silver"], nums: [8, 9, 22],
    energy: [76, 82, 74, 88, 66, 78, 70, 90, 82, 72, 86, 78],
    name: { en: "Scorpio", ko: "전갈자리", ja: "さそり座", zh: "天蝎座", vi: "Bọ Cạp" },
    dates: { en: "Oct 23 – Nov 21", ko: "10월 23일 – 11월 21일", ja: "10月23日 – 11月21日", zh: "10月23日 – 11月21日", vi: "23/10 – 21/11" },
    head: {
      en: "Transformation with staying power.",
      ko: "지속력 있는 변화.",
      ja: "持続力のある変容。",
      zh: "有续航力的蜕变。",
      vi: "Chuyển hóa với sức bền lâu dài."
    },
    advice: {
      en: "Pluto in Aquarius reshapes your home and roots, and Saturn in Aries gives you the stamina to heal what ran in the family. Go deep, but let the good things in.",
      ko: "물병자리의 명왕성이 집과 뿌리를 다시 빚고, 양자리의 토성이 가족에게 흐르던 것을 치유할 체력을 줍니다. 깊이 들어가되 좋은 것도 받아들이세요.",
      ja: "水瓶座の冥王星が家とルーツを組み替え、牡羊座の土星が家系に流れてきたものを癒す体力を与えます。深く潜りつつ、良いものも受け入れましょう。",
      zh: "水瓶座的冥王星重塑你的家与根基，白羊座的土星给你足够耐力去疗愈家族的旧账。往深处走，但也要让美好的事物进来。",
      vi: "Diêm Vương Tinh ở Bảo Bình định hình lại gia đình và cội rễ của bạn, còn Thổ Tinh ở Bạch Dương cho bạn sức bền để chữa lành những gì đã truyền qua nhiều thế hệ. Hãy đi sâu, nhưng cũng để điều tốt đẹp bước vào."
    },
    love: {
      en: "Vulnerability is your real superpower this year.",
      ko: "솔직한 약점의 노출이 올해 당신의 진짜 초능력입니다.",
      ja: "弱さを見せることが、今年の本当の武器です。",
      zh: "坦露脆弱是你今年真正的超能力。",
      vi: "Sự chân thành khi bộc lộ điểm yếu là siêu năng lực thật sự của bạn năm nay."
    },
    career: {
      en: "A bold reinvention of your role brings power.",
      ko: "역할에 대한 과감한 재발명이 힘을 가져옵니다.",
      ja: "役割を大胆に再発明することが力になります。",
      zh: "大胆重塑你的角色会带来力量。",
      vi: "Một cuộc tái tạo táo bạo vai trò của bạn mang lại sức mạnh."
    },
    wealth: {
      en: "Long-term investments beat quick flips.",
      ko: "단기 수익보다 장기 투자가 이깁니다.",
      ja: "短期の売買より長期投資が勝ちます。",
      zh: "长期投资胜过短线炒作。",
      vi: "Đầu tư dài hạn thắng lướt sóng ngắn hạn."
    }
  },
  {
    glyph: "♐", el: "fire", colors: ["violet", "gold", "teal"], nums: [3, 9, 12],
    energy: [84, 78, 90, 80, 72, 86, 92, 76, 82, 74, 88, 80],
    name: { en: "Sagittarius", ko: "사수자리", ja: "いて座", zh: "射手座", vi: "Nhân Mã" },
    dates: { en: "Nov 22 – Dec 21", ko: "11월 22일 – 12월 21일", ja: "11月22日 – 12月21日", zh: "11月22日 – 12月21日", vi: "22/11 – 21/12" },
    head: {
      en: "Expand your horizon — the world is calling.",
      ko: "시야를 넓히세요 — 세상이 부릅니다.",
      ja: "地平を広げる — 世界が呼んでいます。",
      zh: "拓展视野——世界在呼唤你。",
      vi: "Mở rộng chân trời — thế giới đang gọi bạn."
    },
    advice: {
      en: "Jupiter in Leo until July is a travel-and-education blessing; a distant opportunity may appear early in the year. From August, focus on career direction and steady steps.",
      ko: "7월까지 사자자리의 목성은 여행과 배움에 큰 축복입니다. 연초에는 멀리서 온 기회가 찾아올 수 있습니다. 8월부터는 커리어 방향과 꾸준한 걸음에 집중하세요.",
      ja: "7月までの獅子座の木星は旅と学びの大きな祝福。年明けには遠くからのチャンスが現れるかも。8月からは仕事の方向と着実な歩みに集中しましょう。",
      zh: "直到 7 月，狮子座的木星是旅行与学习的祝福；年初可能出现远方的机会。8 月起，专注于事业方向与稳健的脚步。",
      vi: "Mộc Tinh ở Sư Tử đến tháng 7 là phúc lành cho du lịch và học hỏi; một cơ hội từ phương xa có thể xuất hiện đầu năm. Từ tháng 8, hãy tập trung vào định hướng sự nghiệp và những bước đi vững chắc."
    },
    love: {
      en: "An adventure shared brings hearts together.",
      ko: "함께하는 모험이 두 마음을 가까이 합니다.",
      ja: "共有した冒険が二人の心を近づけます。",
      zh: "一起经历的冒险让两颗心靠得更近。",
      vi: "Một chuyến phiêu lưu chung đưa hai trái tim lại gần nhau."
    },
    career: {
      en: "Say yes to a stretch assignment or a new market.",
      ko: "도전적인 임무나 새로운 시장에 ‘예스’하세요.",
      ja: "挑戦的な任務や新しい市場に「はい」と。",
      zh: "对挑战性的任务或新市场说好。",
      vi: "Hãy nói có với một nhiệm vụ thử thách hoặc một thị trường mới."
    },
    wealth: {
      en: "An overseas or online opportunity adds income.",
      ko: "해외나 온라인 기회가 수입을 더합니다.",
      ja: "海外やオンラインの機会が収入を増やします。",
      zh: "海外或线上的机会会增加收入。",
      vi: "Một cơ hội ở nước ngoài hoặc trực tuyến sẽ tăng thêm thu nhập."
    }
  },
  {
    glyph: "♑", el: "earth", colors: ["forest", "charcoal", "champagne"], nums: [3, 8, 26],
    energy: [79, 72, 80, 76, 70, 84, 80, 88, 74, 82, 86, 90],
    name: { en: "Capricorn", ko: "염소자리", ja: "やぎ座", zh: "摩羯座", vi: "Ma Kết" },
    dates: { en: "Dec 22 – Jan 19", ko: "12월 22일 – 1월 19일", ja: "12月22日 – 1月19日", zh: "12月22日 – 1月19日", vi: "22/12 – 19/1" },
    head: {
      en: "Build the foundation of your next decade.",
      ko: "다음 10년의 기반을 세우는 해.",
      ja: "次の10年の土台を築く年。",
      zh: "为下一个十年打下地基。",
      vi: "Xây nền móng cho thập kỷ tiếp theo."
    },
    advice: {
      en: "Saturn in Aries pushes you to stand in your power at home and in your own mind; it is the year to renovate more than just your house. Work hard, rest harder.",
      ko: "양자리의 토성이 집과 마음속에서 당신의 힘을 세우라고 밀어붙입니다. 집만 고치는 게 아니라 삶의 기초를 손보는 해입니다. 열심히 일하고, 더 열심히 쉬세요.",
      ja: "牡羊座の土星が、家でも心の中でも自分の力で立つよう背中を押します。家だけでなく暮らしの土台を改修する年です。よく働き、もっとよく休みましょう。",
      zh: "白羊座的土星推动你在家中和心里站稳自己的力量；这一年不只是翻修房子，更是翻修生活的地基。努力工作，更要好好休息。",
      vi: "Thổ Tinh ở Bạch Dương thúc bạn đứng vững bằng sức mình ở nhà và trong tâm trí; đây là năm để sửa sang không chỉ ngôi nhà mà cả nền tảng cuộc sống. Làm việc chăm chỉ, và nghỉ ngơi còn chăm hơn."
    },
    love: {
      en: "Stability and time-proof commitment take center stage.",
      ko: "안정과 시간이 증명하는 헌신이 중심에 섭니다.",
      ja: "安定と時間が証明する献身が主役になります。",
      zh: "稳定与经得起时间考验的承诺成为主角。",
      vi: "Sự ổn định và cam kết bền vững với thời gian lên ngôi."
    },
    career: {
      en: "Authority grows where you are patient and thorough.",
      ko: "인내하고 꼼꼼한 곳에서 권위가 자랍니다.",
      ja: "忍耐と緻密さの先に権威が育ちます。",
      zh: "耐心与周全之处，权威自然生长。",
      vi: "Uy tín lớn lên ở nơi bạn kiên nhẫn và kỹ lưỡng."
    },
    wealth: {
      en: "A house or property matter turns in your favor.",
      ko: "집이나 부동산 문제가 유리하게 흘러갑니다.",
      ja: "住まいや不動産の話が好転します。",
      zh: "房屋或房产事宜会朝有利于你的方向转变。",
      vi: "Chuyện nhà cửa hoặc bất động sản chuyển theo hướng có lợi cho bạn."
    }
  },
  {
    glyph: "♒", el: "air", colors: ["aqua", "violet", "silver"], nums: [4, 8, 17],
    energy: [80, 76, 88, 74, 84, 78, 72, 90, 82, 76, 92, 86],
    name: { en: "Aquarius", ko: "물병자리", ja: "みずがめ座", zh: "水瓶座", vi: "Bảo Bình" },
    dates: { en: "Jan 20 – Feb 18", ko: "1월 20일 – 2월 18일", ja: "1月20日 – 2月18日", zh: "1月20日 – 2月18日", vi: "20/1 – 18/2" },
    head: {
      en: "A defining chapter — Pluto is rewiring your life.",
      ko: "인생을 다시 배선하는 결정적 장.",
      ja: "人生を再配線する決定的な章。",
      zh: "改写人生的决定性篇章。",
      vi: "Một chương định hình — Diêm Vương Tinh đang đấu lại cuộc đời bạn."
    },
    advice: {
      en: "Pluto in Aquarius is a once-in-a-lifetime transformation of who you are becoming. Let go of old identities; your eccentric ideas are your brightest assets this year.",
      ko: "물병자리의 명왕성은 일생에 한 번 오는 변화로 ‘되어 가는 당신’을 다시 씁니다. 낡은 정체성을 내려놓으세요. 남들과 다른 아이디어가 올해 가장 빛나는 자산입니다.",
      ja: "水瓶座の冥王星は一生に一度の変化で「なりつつある自分」を書き換えます。古いアイデンティティを手放しましょう。風変わりなアイデアが今年いちばん輝く資産です。",
      zh: "水瓶座的冥王星是一生一次的转型，重写你正在成为的那个人。放下旧的身份认同；你独特的想法是今年最闪亮的资产。",
      vi: "Diêm Vương Tinh ở Bảo Bình là một cuộc chuyển hóa một đời cho con người bạn đang trở thành. Hãy buông những bản sắc cũ; những ý tưởng khác lạ của bạn là tài sản sáng giá nhất năm nay."
    },
    love: {
      en: "Unusual honesty and friendship-first romance blossom.",
      ko: "색다른 솔직함과 우정에서 시작하는 사랑이 꽃핍니다.",
      ja: "型破りな正直さと友情から始まる恋が芽生えます。",
      zh: "不同寻常的坦诚与从友情开始的恋情会绽放。",
      vi: "Sự chân thật khác thường và tình yêu bắt đầu từ tình bạn sẽ nở hoa."
    },
    career: {
      en: "Innovation sets you apart from the crowd.",
      ko: "혁신이 당신을 무리와 구별해 줍니다.",
      ja: "革新性があなたを際立たせます。",
      zh: "创新让你在人群中脱颖而出。",
      vi: "Sự đổi mới khiến bạn khác biệt giữa đám đông."
    },
    wealth: {
      en: "Tech or community-based income streams grow.",
      ko: "기술이나 커뮤니티 기반 수입이 자랍니다.",
      ja: "テクノロジーやコミュニティ型の収入が伸びます。",
      zh: "科技或社群型的收入来源会增长。",
      vi: "Các nguồn thu từ công nghệ hoặc cộng đồng sẽ lớn lên."
    }
  },
  {
    glyph: "♓", el: "water", colors: ["pearl", "violet", "teal"], nums: [7, 2, 12],
    energy: [74, 78, 70, 82, 68, 76, 88, 72, 80, 86, 74, 84],
    name: { en: "Pisces", ko: "물고기자리", ja: "うお座", zh: "双鱼座", vi: "Song Ngư" },
    dates: { en: "Feb 19 – Mar 20", ko: "2월 19일 – 3월 20일", ja: "2月19日 – 3月20日", zh: "2月19日 – 3月20日", vi: "19/2 – 20/3" },
    head: {
      en: "Dreams meet practical magic.",
      ko: "꿈이 현실의 마법을 만나는 해.",
      ja: "夢が現実の魔法と出会う年。",
      zh: "梦想遇见务实的魔法。",
      vi: "Giấc mơ gặp phép màu thực tế."
    },
    advice: {
      en: "Neptune in Aries asks you to turn vague dreams into a simple plan. Saturn nearby teaches you to put boundaries around your energy — your creativity will thank you.",
      ko: "양자리의 해왕성은 흐릿한 꿈을 단순한 계획으로 바꾸라고 요청합니다. 곁의 토성은 에너지에 경계를 두라고 가르칩니다 — 당신의 창의성이 고마워할 거예요.",
      ja: "牡羊座の海王星は、ぼんやりした夢をシンプルな計画に変えるよう求めています。そばの土星はエネルギーに境界を引くことを教えてくれます — あなたの創造力が喜ぶはずです。",
      zh: "白羊座的海王星请你把朦胧的梦变成简单的计划。身旁的土星教你为自己的能量划出界限——你的创造力会感谢你。",
      vi: "Hải Vương Tinh ở Bạch Dương yêu cầu bạn biến những giấc mơ mơ hồ thành một kế hoạch đơn giản. Thổ Tinh bên cạnh dạy bạn đặt ranh giới cho năng lượng — sự sáng tạo của bạn sẽ biết ơn."
    },
    love: {
      en: "A gentle, soulful connection brings healing.",
      ko: "부드럽고 영적인 연결이 치유를 가져옵니다.",
      ja: "やさしく魂に響くつながりが癒しをもたらします。",
      zh: "温柔而有灵性的联结带来疗愈。",
      vi: "Một kết nối dịu dàng, thấu tâm mang lại sự chữa lành."
    },
    career: {
      en: "Your imagination is a skill — show it in an actual proposal.",
      ko: "상상력도 기술입니다 — 실제 제안서로 보여 주세요.",
      ja: "想像力もスキル — 実際の提案で見せましょう。",
      zh: "想象力也是一种技能——把它放进一份真正的提案里。",
      vi: "Trí tưởng tượng cũng là một kỹ năng — hãy thể hiện nó trong một đề xuất thật."
    },
    wealth: {
      en: "Budgeting turns wishes into real savings.",
      ko: "예산을 세우면 소원이 진짜 저축이 됩니다.",
      ja: "予算を決めると、願いが本当の貯蓄に変わります。",
      zh: "做好预算，愿望就会变成真实的储蓄。",
      vi: "Lập ngân sách biến ước muốn thành tiết kiệm thật sự."
    }
  }
];
