// 每個練唱版本使用唯一 id。新增項目後，歌單與專輯篩選會自動收錄。
// 同一首歌的不同影片共用 trackId 和發行專輯，官方 MV 設為 primary: true。
// 其他版本可省略 cues 以沿用官方 MV 時間軸；獨立對時的版本可提供自己的 cues。
// lyricOffsetSeconds 為該版本的預設偏移，負數提前，正數延後；空的 cues 表示待對時。
// cover 可省略，歌單會嘗試顯示指定影片的 YouTube 縮圖。

// 官方 MV 依影片字幕對時。現場版依舞台畫面上的歌詞估算逐句時間。
const loveMeMoreLyrics = [
  { mv: { start: 14, end: 17 }, live: { start: 14, end: 17 }, text: "Oh", phonetic: "", translation: "喔" },
  { mv: { start: 21, end: 25 }, live: { start: 21, end: 25 }, text: "Oh baby", phonetic: "", translation: "喔，寶貝" },

  { mv: { start: 40 }, live: { start: 40 }, text: "너의 두 눈 속에 내가 가득할 땐", phonetic: "諾欸 杜 努恩 搜給 內嘎 嘎德卡爾 代恩", translation: "當你眼裡滿滿都是我" },
  { mv: { start: 44 }, live: { start: 44 }, text: "세상을 다 가진 듯한 기분 yeah", phonetic: "塞桑額爾 達 嘎津 德坦 基奔 yeah", translation: "就像擁有了全世界 yeah" },
  { mv: { start: 49 }, live: { start: 49 }, text: "벅찬 설렘 속에 또다시 꿈꾸곤 해 ooh", phonetic: "波克燦 瑟雷姆 搜給 豆達希 咕姆咕貢 黑 ooh", translation: "在滿溢的心動裡，我又做起了夢 ooh" },
  { mv: { start: 55 }, live: { start: 54.5 }, text: "끝이 없는 너란 꿈", phonetic: "克七 歐姆嫩 諾蘭 咕姆", translation: "你是我做不完的夢" },

  { mv: { start: 58 }, live: { start: 57.5 }, text: "사랑이라는 소중한 마음", phonetic: "撒朗伊拉嫩 搜中韓 馬恩", translation: "那份叫做愛的珍貴心意" },
  { mv: { start: 63 }, live: { start: 62.5 }, text: "너 아니면 몰라", phonetic: "諾 阿尼勉 摩拉", translation: "如果沒有你，我也不會懂" },
  { mv: { start: 64 }, live: { start: 64 }, text: "그저 흘러가 버릴 감정일 뿐야", phonetic: "克啾 呵漏嘎 波里爾 甘炯伊爾 布尼呀", translation: "只會是轉眼就流逝的感情" },
  { mv: { start: 67 }, live: { start: 67 }, text: "넌 날 깨워내", phonetic: "諾恩 那爾 給窩內", translation: "你喚醒了我" },
  { mv: { start: 69 }, live: { start: 69 }, text: "늘 새롭게 가슴 뛰게 해 you’re mine", phonetic: "訥爾 塞洛給 嘎森姆 堆給 黑 you’re mine", translation: "每一次都讓我重新心動，you’re mine" },
  { mv: { start: 74 }, live: { start: 73.5 }, text: "너만이 내 답인 거야", phonetic: "諾馬尼 內 達賓 勾呀", translation: "只有你是我的答案" },

  { mv: { start: 76 }, live: { start: 76.5 }, text: "영원은 없다 해도 yeah", phonetic: "永沃嫩 歐普搭 黑豆 yeah", translation: "就算有人說沒有永遠 yeah" },
  { mv: { start: 81 }, live: { start: 81.5 }, text: "믿지 않을 거라고", phonetic: "密基 阿訥爾 勾拉勾", translation: "我也不會相信" },

  { mv: { start: 84 }, live: { start: 83.5 }, text: "Baby 처음 느낌 그대로 늘 love me more", phonetic: "Baby 邱恩姆 訥金姆 克代洛 訥爾 love me more", translation: "寶貝，帶著最初的心動，一直再多愛我一點" },
  { mv: { start: 89 }, live: { start: 88.5 }, text: "시간이 흘러도 난 여전히 너야", phonetic: "希嘎尼 呵漏豆 南 唷炯希 諾呀", translation: "就算時光流逝，我心裡依然是你" },
  { mv: { start: 94 }, live: { start: 93.5 }, text: "Oh baby 멎지 않을 꿈결처럼 love me more", phonetic: "Oh baby 默基 阿訥爾 咕姆給爾 秋隆 love me more", translation: "喔，寶貝，像一場不會停下的夢，再多愛我一點" },
  { mv: { start: 98 }, live: { start: 98.5 }, text: "영원히 계속될 꿈인 듯이", phonetic: "永沃恩希 給搜克堆爾 咕民 德希", translation: "就像一場會永遠延續的夢" },

  { mv: { start: 103 }, live: { start: 102.5 }, text: "이대로만 love me more", phonetic: "伊代洛曼 love me more", translation: "就這樣，再多愛我一點" },
  { mv: { start: 105 }, live: { start: 105 }, text: "영원토록 love me more", phonetic: "永沃恩托洛克 love me more", translation: "直到永遠，再多愛我一點" },
  { mv: { start: 108 }, live: { start: 107 }, text: "Ooh love me more", phonetic: "", translation: "喔，再多愛我一點" },
  { mv: { start: 110 }, live: { start: 109.5 }, text: "지금처럼 love forever", phonetic: "基根姆秋隆 love forever", translation: "像現在這樣，永遠相愛" },

  { mv: { start: 113 }, live: { start: 112.5 }, text: "Love me more", phonetic: "", translation: "再多愛我一點" },
  { mv: { start: 114 }, live: { start: 114 }, text: "이대로만 love me more", phonetic: "伊代洛曼 love me more", translation: "就這樣，再多愛我一點" },
  { mv: { start: 116, end: 120 }, live: { start: 116, end: 120 }, text: "영원히 계속될 꿈인 듯이", phonetic: "永沃恩希 給搜克堆爾 咕民 德希", translation: "就像一場會永遠延續的夢" },

  { mv: { start: 122 }, live: { start: 122.5 }, text: "너로 인해 핀 채 마주했던 이 세상", phonetic: "諾洛 因黑 拼 切 馬朱黑東 伊 塞桑", translation: "我因你而綻放，又遇見了這個世界" },
  { mv: { start: 127 }, live: { start: 127 }, text: "이토록 날 빛낸 너의 그 사랑 넌 알까", phonetic: "伊托龍 那爾 賓內恩 諾欸 克 撒朗 諾恩 阿爾嘎", translation: "你的愛讓我如此耀眼，你知道嗎？" },
  { mv: { start: 131 }, live: { start: 131.5 }, text: "네가 있어 완성되는 이 순간", phonetic: "尼嘎 伊搜 完松堆嫩 伊 順甘", translation: "因為有你，這一刻才完整" },
  { mv: { start: 136 }, live: { start: 135.5 }, text: "너에게도 속삭여 주고 싶어", phonetic: "諾欸給豆 搜克撒ㄍㄧㄜ 朱勾 希波", translation: "我也想輕聲說給你聽" },

  { mv: { start: 140 }, live: { start: 140 }, text: "영원은 없다 해도 yeah", phonetic: "永沃嫩 歐普搭 黑豆 yeah", translation: "就算有人說沒有永遠 yeah" },
  { mv: { start: 145 }, live: { start: 144.5 }, text: "믿지 않을 거라고 baby yeah", phonetic: "密基 阿訥爾 勾拉勾 baby yeah", translation: "我也不會相信，寶貝 yeah" },

  { mv: { start: 149 }, live: { start: 149 }, text: "처음 느낌 그대로 늘 love me more", phonetic: "邱恩姆 訥金姆 克代洛 訥爾 love me more", translation: "帶著最初的心動，一直再多愛我一點" },
  { mv: { start: 153 }, live: { start: 153.5 }, text: "시간이 흘러도 난 여전히 너야", phonetic: "希嘎尼 呵漏豆 南 唷炯希 諾呀", translation: "就算時光流逝，我心裡依然是你" },
  { mv: { start: 158 }, live: { start: 158 }, text: "Oh baby 멎지 않을 꿈결처럼 love me more", phonetic: "Oh baby 默基 阿訥爾 咕姆給爾 秋隆 love me more", translation: "喔，寶貝，像一場不會停下的夢，再多愛我一點" },
  { mv: { start: 162 }, live: { start: 162.5 }, text: "영원히 계속될 꿈인 듯이", phonetic: "永沃恩希 給搜克堆爾 咕民 德希", translation: "就像一場會永遠延續的夢" },

  { mv: { start: 167, end: 170.5 }, live: { start: 167, end: 169.5 }, text: "이대로만 love me more", phonetic: "伊代洛曼 love me more", translation: "就這樣，再多愛我一點" },

  { mv: { start: 176 }, live: { start: 175.5 }, text: "이대로만 love me more", phonetic: "伊代洛曼 love me more", translation: "就這樣，再多愛我一點" },
  { mv: { start: 178 }, live: { start: 178 }, text: "영원토록 love me more", phonetic: "永沃恩托洛克 love me more", translation: "直到永遠，再多愛我一點" },
  { mv: { start: 181 }, live: { start: 180.5 }, text: "Ooh love me more", phonetic: "", translation: "喔，再多愛我一點" },
  { mv: { start: 183 }, live: { start: 183 }, text: "지금처럼 love forever", phonetic: "基根姆秋隆 love forever", translation: "像現在這樣，永遠相愛" },

  { mv: { start: 186 }, live: { start: 186 }, text: "Love me more", phonetic: "", translation: "再多愛我一點" },
  { mv: { start: 187 }, live: { start: 187.5 }, text: "이대로만 love me more", phonetic: "伊代洛曼 love me more", translation: "就這樣，再多愛我一點" },
  { mv: { start: 189, end: 193 }, live: { start: 189, end: 193 }, text: "영원히 계속될 꿈인 듯이", phonetic: "永沃恩希 給搜克堆爾 咕民 德希", translation: "就像一場會永遠延續的夢" },
];

function loveMeMoreCues(version) {
  return loveMeMoreLyrics.map(({ text, phonetic, translation, [version]: timing }) => ({
    ...timing, text, phonetic, translation,
  }));
}

globalThis.karaokeSongs = [
  {
    "id": "apink-christmas-candlelight",
    "title": "Christmas Candlelight",
    "artist": "Apink",
    "album": "2026 Winter With Us: Christmas Recipe",
    "trackNumber": 2,
    "version": "it's Live · Band LIVE",
    "youtubeId": "kFUSQpUmT-Y",
    "cover": "christmas-candlelight.webp",
    "aliases": [
      "에이핑크",
      "聖誕燭光",
      "chritmas candlelight"
    ],
    "theme": {
      "glow": "#4d56a0",
      "background": "#15142d",
      "panel": "#302c58",
      "accent": "#ffdda6"
    },
    "cues": [
      {"start": 25.7, "text": "까만 어둠 내려와", "phonetic": "嘎曼 歐頓 內留哇", "translation": "漆黑的夜幕降臨"},
      {"start": 28.7, "text": "아무것도 보이지 않아도", "phonetic": "阿姆勾豆 波依基 阿拿豆", "translation": "就算什麼都看不見"},
      {"start": 33.5, "end": 36.9, "text": "You have my love", "phonetic": "", "translation": "妳擁有我的愛"},
      {"start": 38.7, "text": "오늘은 널 위해", "phonetic": "歐訥倫 諾 威黑", "translation": "今天為了妳"},
      {"start": 41.5, "text": "이 작은 촛불 하나 더 밝혀봐", "phonetic": "伊 札根 秋布 哈拿 多 拔卻 博哇", "translation": "再點亮一支小蠟燭"},
      {"start": 46.5, "text": "이 어둠이 두렵지 않게", "phonetic": "伊 歐度米 杜留基 安給", "translation": "讓妳不再害怕黑暗"},
      {"start": 51.1, "text": "점점 밝혀지는 불빛 속에서 난 너를 기다려", "phonetic": "漸漸 拔卻基嫩 不必 搜給搜 南 諾勒 基達留", "translation": "在漸漸亮起的燈火中，我等著妳"},
      {"start": 57.2, "end": 63, "text": "가장 밝은 밤의 Christmas day", "phonetic": "卡將 拔根 巴美 Christmas day", "translation": "最明亮的夜晚，聖誕節"},
      {"start": 64.3, "text": "Shall we make a wish?", "phonetic": "", "translation": "我們一起許個願好嗎？"},
      {"start": 65.9, "text": "I’ve been waiting for tonight", "phonetic": "", "translation": "我一直在等今晚"},
      {"start": 70.4, "text": "그 어떤 소원도 꼭 이루어지기를", "phonetic": "克 歐東 搜元豆 勾 伊嚕歐基基勒", "translation": "願每一個心願都能實現"},
      {"start": 76.5, "text": "거리마다 고요한 사랑을 속삭여", "phonetic": "勾里馬達 勾唷韓 撒朗額 搜撒交", "translation": "在每條街上輕聲訴說愛意"},
      {"start": 83.3, "text": "가장 빛나는 밤이 되어 널 찾아갈게", "phonetic": "卡將 賓拿嫩 巴米 堆歐 諾 恰加嘎給", "translation": "我會化作最閃亮的夜晚，去找妳"},
      {"start": 89.7, "text": "It’s Christmas", "phonetic": "", "translation": "聖誕節到了"},
      {"start": 91.1, "text": "새하얀 눈이 또 내려와", "phonetic": "塞哈央 努尼 豆 內留哇", "translation": "雪白的雪花又飄了下來"},
      {"start": 94.2, "text": "마치 다른 세상 같아", "phonetic": "馬七 達倫 塞桑 嘎他", "translation": "彷彿來到另一個世界"},
      {"start": 96.4, "text": "(I want, say you love me)", "phonetic": "和聲", "translation": "我想聽妳說愛我"},
      {"start": 99.5, "text": "그 말 한마디면 돼 난", "phonetic": "克 馬 韓馬迪勉 堆 南", "translation": "對我來說，有那一句就夠了"},
      {"start": 102.5, "text": "점점 밝혀지는 불빛 속에서 난 너를 기다려", "phonetic": "漸漸 拔卻基嫩 不必 搜給搜 南 諾勒 基達留", "translation": "在漸漸亮起的燈火中，我等著妳"},
      {"start": 108.7, "text": "가장 밝은 밤의 이 거리를 너와", "phonetic": "卡將 拔根 巴美 伊 勾里勒 諾哇", "translation": "在最亮的夜裡，和妳一起走在這條街上"},
      {"start": 115.6, "text": "Shall we make a wish?", "phonetic": "", "translation": "我們一起許個願好嗎？"},
      {"start": 117.3, "text": "I’ve been waiting for tonight", "phonetic": "", "translation": "我一直在等今晚"},
      {"start": 121.9, "text": "그 어떤 소원도 꼭 이루어지기를", "phonetic": "克 歐東 搜元豆 勾 伊嚕歐基基勒", "translation": "願每一個心願都能實現"},
      {"start": 127.9, "text": "거리마다 고요한 사랑을 속삭여", "phonetic": "勾里馬達 勾唷韓 撒朗額 搜撒交", "translation": "在每條街上輕聲訴說愛意"},
      {"start": 134.7, "text": "가장 빛나는 밤이 되어 널 찾아갈게", "phonetic": "卡將 賓拿嫩 巴米 堆歐 諾 恰加嘎給", "translation": "我會化作最閃亮的夜晚，去找妳"},
      {"start": 141.1, "end": 142.9, "text": "It’s Christmas", "phonetic": "", "translation": "聖誕節到了"},
      {"start": 154.4, "text": "And I wish for better days", "phonetic": "", "translation": "我也盼望更美好的日子"},
      {"start": 157.5, "text": "Like the night we fell in love", "phonetic": "", "translation": "像我們相愛的那一夜"},
      {"start": 160.5, "text": "Look at that light", "phonetic": "", "translation": "看看那道光"},
      {"start": 163.6, "text": "It’s right in your heart", "phonetic": "", "translation": "它就在妳心裡"},
      {"start": 168.7, "text": "Shall we make a wish?", "phonetic": "", "translation": "我們一起許個願好嗎？"},
      {"start": 170.3, "text": "I’ve been waiting for tonight", "phonetic": "", "translation": "我一直在等今晚"},
      {"start": 174.9, "text": "그 어떤 소원도 꼭 이루어지기를", "phonetic": "克 歐東 搜元豆 勾 伊嚕歐基基勒", "translation": "願每一個心願都能實現"},
      {"start": 181, "text": "오늘만은 누구도 외롭지 않기를", "phonetic": "歐訥馬嫩 努古豆 外洛基 安基勒", "translation": "願至少今天，誰都不孤單"},
      {"start": 187.8, "text": "온기 가득한 밤이 되어 널 안아줄게", "phonetic": "溫基 卡得坎 巴米 堆歐 諾 阿拿朱給", "translation": "我會化作滿是暖意的夜晚，擁抱妳"},
      {"start": 194.2, "end": 197, "text": "It’s Christmas", "phonetic": "", "translation": "聖誕節到了"}
    ]
  },
  {
    "id": "with-us-christmas-recipe",
    "title": "Christmas Recipe",
    "artist": "Apink、Whee In、HUI",
    "album": "2026 Winter With Us: Christmas Recipe",
    "trackNumber": 1,
    "version": "官方 MV",
    "youtubeId": "kdQsPNkrIEI",
    "aliases": [
      "크리스마스 레시피",
      "聖誕食譜",
      "聖誕配方",
      "에이핑크",
      "휘인",
      "후이",
      "WITHUS"
    ],
    "theme": {
      "glow": "#842f2e",
      "background": "#201519",
      "panel": "#21382f",
      "accent": "#ffda9e"
    },
    "cues": [
      {"start": 14, "text": "Merry Merry Christmas", "phonetic": "", "translation": "聖誕快樂！"},
      {"start": 17, "text": "Happy Happy Christmas", "phonetic": "", "translation": "祝你有個快樂的聖誕節！"},
      {"start": 20, "text": "설레는 마음 한 스푼", "phonetic": "瑟雷嫩 馬恩 韓 思噗恩", "translation": "加一匙心動"},
      {"start": 23, "text": "완벽한 우리 Christmas Recipe", "phonetic": "完標坎 烏里 Christmas Recipe", "translation": "我們完美的聖誕配方"},
      {"start": 30, "text": "하얀 눈이 쌓인 여기 거리에서", "phonetic": "哈央 努尼 撒因 唷基 勾里欸搜", "translation": "在這條白雪堆積的街上"},
      {"start": 36, "text": "초록빛 트리가 우리를 비추네", "phonetic": "邱洛必特 特里嘎 烏里勒 比秋內", "translation": "翠綠的聖誕樹映照著我們"},
      {"start": 43, "text": "사르르 녹아드는 설레는 네 말들이", "phonetic": "撒勒勒 諾嘎得嫩 瑟雷嫩 內 馬德里", "translation": "你那些讓我心動的話，悄悄融化"},
      {"start": 49, "text": "하나둘씩 섞여가며 사랑을 만들고 있어", "phonetic": "哈那都西 搜ㄍㄧㄛ嘎謬 撒朗額 曼得勾 伊搜", "translation": "一點一滴混在一起，慢慢變成愛"},
      {"start": 55, "text": "Merry Merry Christmas", "phonetic": "", "translation": "聖誕快樂！"},
      {"start": 58, "text": "Happy Happy Christmas", "phonetic": "", "translation": "祝你有個快樂的聖誕節！"},
      {"start": 61, "text": "영화 같은 하루 속에 하얗게 내린 눈처럼", "phonetic": "永花 卡疼 哈魯 搜給 哈呀給 內林 努恩邱隆", "translation": "在電影般的一天裡，像飄落的白雪"},
      {"start": 68, "text": "사랑스러운 너와 함께라서 좋아", "phonetic": "撒朗思柔恩 諾哇 夯給拉搜 啾哇", "translation": "和可愛的你在一起，真好"},
      {"start": 74, "text": "설레는 마음 한 스푼", "phonetic": "瑟雷嫩 馬恩 韓 思噗恩", "translation": "加一匙心動"},
      {"start": 77, "text": "완벽한 우리 Christmas Recipe", "phonetic": "完標坎 烏里 Christmas Recipe", "translation": "我們完美的聖誕配方"},
      {"start": 84, "text": "차가운 겨울도 포근해지잖아", "phonetic": "恰嘎溫 求烏豆 波根黑基加那", "translation": "連寒冷的冬天都變得溫暖"},
      {"start": 90, "text": "서로가 있어서 달콤한 기억들로", "phonetic": "搜洛嘎 伊搜搜 達空韓 基歐德洛", "translation": "因為有彼此，留下的都是甜甜的回憶"},
      {"start": 97, "text": "사르르 녹아드는 설레는 네 말들이", "phonetic": "撒勒勒 諾嘎得嫩 瑟雷嫩 內 馬德里", "translation": "你那些讓我心動的話，悄悄融化"},
      {"start": 103, "text": "하나둘씩 섞여가며", "phonetic": "哈那都西 搜ㄍㄧㄛ嘎謬", "translation": "一點一滴混在一起"},
      {"start": 106.14, "text": "사랑을 만들고 있어", "phonetic": "撒朗額 曼得勾 伊搜", "translation": "慢慢變成愛"},
      {"start": 109, "text": "Merry Merry Christmas", "phonetic": "", "translation": "聖誕快樂！"},
      {"start": 112, "text": "Happy Happy Christmas", "phonetic": "", "translation": "祝你有個快樂的聖誕節！"},
      {"start": 116, "text": "영화 같은 하루 속에 하얗게 내린 눈처럼", "phonetic": "永花 卡疼 哈魯 搜給 哈呀給 內林 努恩邱隆", "translation": "在電影般的一天裡，像飄落的白雪"},
      {"start": 122, "text": "사랑스러운 너와 함께라서 좋아", "phonetic": "撒朗思柔恩 諾哇 夯給拉搜 啾哇", "translation": "和可愛的你在一起，真好"},
      {"start": 128, "text": "설레는 마음 한 스푼", "phonetic": "瑟雷嫩 馬恩 韓 思噗恩", "translation": "加一匙心動"},
      {"start": 131, "text": "완벽한 우리 Christmas Recipe", "phonetic": "完標坎 烏里 Christmas Recipe", "translation": "我們完美的聖誕配方"},
      {"start": 135, "text": "멀리서 불어오는 저 시린 바람도 이젠 더", "phonetic": "摸里搜 布羅歐嫩 秋 西林 巴朗豆 伊間 豆", "translation": "就連遠處吹來的刺骨寒風，如今也"},
      {"start": 141, "text": "두렵지 않아", "phonetic": "都留基 阿那", "translation": "不再害怕"},
      {"start": 143, "text": "너와 나 함께라면 완벽하니까", "phonetic": "諾哇 那 夯給拉謬恩 完標卡尼嘎", "translation": "只要你我在一起，一切就很完美"},
      {"start": 150, "text": "Christmas day", "phonetic": "", "translation": "聖誕節"},
      {"start": 154, "text": "Merry Merry Christmas", "phonetic": "", "translation": "聖誕快樂！"},
      {"start": 157, "text": "Happy Happy Christmas", "phonetic": "", "translation": "祝你有個快樂的聖誕節！"},
      {"start": 160, "text": "영화 같은 하루 속에", "phonetic": "永花 卡疼 哈魯 搜給", "translation": "在電影般的一天裡"},
      {"start": 163.16, "text": "하얗게 내린 눈처럼", "phonetic": "哈呀給 內林 努恩邱隆", "translation": "像飄落的白雪"},
      {"start": 166, "text": "사랑스러운 너와", "phonetic": "撒朗思柔恩 諾哇", "translation": "和可愛的你"},
      {"start": 169.15, "text": "함께라서 좋아", "phonetic": "夯給拉搜 啾哇", "translation": "能在一起，真好"},
      {"start": 173, "text": "설레는 마음 한 스푼", "phonetic": "瑟雷嫩 馬恩 韓 思噗恩", "translation": "加一匙心動"},
      {"start": 176, "text": "완벽한 우리 Christmas Recipe", "phonetic": "完標坎 烏里 Christmas Recipe", "translation": "我們完美的聖誕配方", "end": 180.5}
    ]
  },
  {
    "id": "apink-love-me-more-mv",
    "trackId": "apink-love-me-more",
    "primary": true,
    "title": "Love Me More",
    "artist": "Apink",
    "album": "RE : LOVE",
    "trackNumber": 1,
    "version": "官方 MV",
    "youtubeId": "y2os26sMjOg",
    "aliases": ["에이핑크", "RE:LOVE"],
    "timingNote": "依官方 MV 字幕逐句對時，亮字進度依句長估算。",
    "theme": {
      "glow": "#654a73",
      "background": "#211a30",
      "panel": "#382a4b",
      "accent": "#ffdfef"
    },
    "cues": loveMeMoreCues("mv")
  },
  {
    "id": "apink-love-me-more-its-live",
    "trackId": "apink-love-me-more",
    "title": "Love Me More",
    "artist": "Apink",
    "album": "RE : LOVE",
    "version": "it’s Live · Band LIVE",
    "youtubeId": "iL0jeKQqQNk",
    "aliases": ["에이핑크", "RE:LOVE", "it's live", "樂團現場版"],
    "lyricOffsetSeconds": -0.8,
    "timingNote": "依現場畫面上的歌詞估算時間，練唱時可用 0.1 秒按鈕微調。",
    "theme": {
      "glow": "#793563",
      "background": "#261528",
      "panel": "#492440",
      "accent": "#ffd3ec"
    },
    "cues": loveMeMoreCues("live")
  }
];

function compareKaraokeVersions(first, second) {
  return Number(Boolean(second.primary)) - Number(Boolean(first.primary));
}

function getKaraokeCues(song) {
  if (song.cues) return song.cues;
  const primary = song.trackId && karaokeSongs.find(entry => entry.trackId === song.trackId && entry.primary);
  return primary?.cues ?? [];
}
