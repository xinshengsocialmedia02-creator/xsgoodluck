export type LuckLevel = '大吉' | '吉' | '中吉' | '小吉' | '末吉' | '凶' | '大凶';

export interface Fortune {
  id: number;
  luck: LuckLevel;
  title: string;
  quote: string;
  advice: string;
  poetry: string;
  nobleZodiac: string;
  luckyColor: { name: string; hex: string };
  luckyNumber: number;
  scores: {
    overall: { stars: number; text: string };
    love: { stars: number; text: string };
    career: { stars: number; text: string };
    wealth: { stars: number; text: string };
  };
  dailyAction?: string;
}

export const fortunes: Fortune[] = [
  {
    id: 1,
    luck: '大吉',
    title: '旭日東昇',
    poetry: '雲開見日影，萬里照乾坤。',
    quote: '今日運勢如虹，正是展現才華、開拓新局的最佳時機。',
    advice: '保持謙遜與專注，積極把握眼前的機會。',
    nobleZodiac: '獅子座',
    luckyColor: { name: '朱砂紅', hex: '#B22222' },
    luckyNumber: 8,
    scores: {
      overall: { stars: 3, text: '今日運勢如旭日東昇，萬事亨通，正是大展拳腳的好時機。' },
      love: { stars: 2, text: '感情穩定，適合與伴侶共同規劃未來。' },
      career: { stars: 3, text: '事業上有貴人相助，工作效率極高。' },
      wealth: { stars: 3, text: '財運亨通，投資理財皆有收穫。' }
    }
  },
  {
    id: 2,
    luck: '大吉',
    title: '金玉滿堂',
    poetry: '財源如水湧，福祿自天來。',
    quote: '財星高照，不僅有物質上的收穫，內心也感到充實與平靜。',
    advice: '適合進行理財規劃，或與長輩交流經驗。',
    nobleZodiac: '天秤座',
    luckyColor: { name: '胭脂紅', hex: '#9E2A2B' },
    luckyNumber: 6,
    scores: {
      overall: { stars: 3, text: '福星高照，生活各方面都顯得和諧美滿。' },
      love: { stars: 2, text: '情投意合，與心儀對象有更深層的交流。' },
      career: { stars: 2, text: '職場表現受到肯定，有晉升或加薪的可能。' },
      wealth: { stars: 3, text: '財源廣進，意外之財也可能降臨。' }
    }
  },
  {
    id: 3,
    luck: '吉',
    title: '順水推舟',
    poetry: '輕舟過萬重，兩岸猿聲消。',
    quote: '事情進展順利，過去的積累開始產生正向的回饋。',
    advice: '順勢而為，不要過度強求，自然會有好結果。',
    nobleZodiac: '巨蟹座',
    luckyColor: { name: '絳紅', hex: '#8B0000' },
    luckyNumber: 3,
    scores: {
      overall: { stars: 2, text: '運勢平穩，只要按部就班，事情自會順利解決。' },
      love: { stars: 2, text: '平淡中見真情，享受寧靜的相處時光。' },
      career: { stars: 2, text: '工作進度符合預期，適合處理日常事務。' },
      wealth: { stars: 2, text: '收支平衡，不宜進行高風險投資。' }
    }
  },
  {
    id: 4,
    luck: '中吉',
    title: '漸入佳境',
    poetry: '枯木逢春發，枝頭葉更青。',
    quote: '雖然起步較慢，但穩定前行中，成功已在不遠處。',
    advice: '堅持當下的方向，耐心是通往成功的必經之路。',
    nobleZodiac: '摩羯座',
    luckyColor: { name: '棗紅', hex: '#7B1113' },
    luckyNumber: 9,
    scores: {
      overall: { stars: 2, text: '運勢正逐漸好轉，保持耐心，好消息即將到來。' },
      love: { stars: 2, text: '關係逐漸升溫，多一點關心會讓彼此更親近。' },
      career: { stars: 2, text: '努力開始被看見，職場地位穩步提升。' },
      wealth: { stars: 2, text: '財運穩定，適合長期投資規劃。' }
    }
  },
  {
    id: 5,
    luck: '小吉',
    title: '平安是福',
    poetry: '隨緣守分內，淡泊見真情。',
    quote: '生活平穩無波，這份寧靜是今日最珍貴的財富。',
    advice: '珍惜與家人的相處時光，享受簡單的快樂。',
    nobleZodiac: '處女座',
    luckyColor: { name: '赤紅', hex: '#E32636' },
    luckyNumber: 2,
    scores: {
      overall: { stars: 2, text: '平安喜樂的一天，適合放慢腳步，享受生活。' },
      love: { stars: 2, text: '細水長流的感情，溫馨而踏實。' },
      career: { stars: 2, text: '職場環境和諧，同事間合作愉快。' },
      wealth: { stars: 2, text: '財運平平，知足常樂。' }
    }
  },
  {
    id: 6,
    luck: '末吉',
    title: '守得雲開',
    poetry: '欲求好事近，須待月明時。',
    quote: '目前尚處於蓄勢期，不宜急躁，靜待時機成熟。',
    advice: '充實自我，為未來的爆發做好充分準備。',
    nobleZodiac: '白羊座',
    luckyColor: { name: '緋紅', hex: '#D70040' },
    luckyNumber: 7,
    scores: {
      overall: { stars: 2, text: '雖然目前有些阻礙，但只要堅持，終會迎來轉機。' },
      love: { stars: 1, text: '容易產生誤會，溝通時請多一點耐心。' },
      career: { stars: 2, text: '工作壓力較大，需注意身心健康。' },
      wealth: { stars: 1, text: '開銷較大，需嚴格控制預算。' }
    }
  },
  {
    id: 7,
    luck: '吉',
    title: '貴人相助',
    poetry: '出門逢知己，萬事皆亨通。',
    quote: '社交運勢佳，與他人的合作將帶來意想不到的突破。',
    advice: '多聽取他人的意見，團隊合作勝過單打獨鬥。',
    nobleZodiac: '雙子座',
    luckyColor: { name: '深紅', hex: '#800000' },
    luckyNumber: 5,
    scores: {
      overall: { stars: 2, text: '人際關係活躍，多參與社交活動會有意外收穫。' },
      love: { stars: 3, text: '桃花運旺盛，單身者有機會遇到心儀對象。' },
      career: { stars: 2, text: '合作洽談順利，能獲得他人的支持與幫助。' },
      wealth: { stars: 2, text: '財運平穩，適合與朋友交流投資心得。' }
    }
  },
  {
    id: 8,
    luck: '中吉',
    title: '靈感泉湧',
    poetry: '思如泉水湧，才氣動乾坤。',
    quote: '思維敏捷，適合處理複雜的問題或進行創意策劃。',
    advice: '將閃現的靈感記錄下來，並嘗試付諸實踐。',
    nobleZodiac: '水瓶座',
    luckyColor: { name: '鐵鏽紅', hex: '#8B4513' },
    luckyNumber: 1,
    scores: {
      overall: { stars: 2, text: '創意十足的一天，適合進行腦力激盪與規劃。' },
      love: { stars: 2, text: '與伴侶有共同話題，溝通愉快。' },
      career: { stars: 3, text: '工作表現出色，能提出獨到的見解。' },
      wealth: { stars: 2, text: '財運尚可，適合小額投資。' }
    }
  },
  {
    id: 9,
    luck: '大吉',
    title: '萬象更新',
    poetry: '福祿雙全至，喜氣盈門庭。',
    quote: '各方面運勢皆處於巔峰，是執行重大決策的良機。',
    advice: '果斷行動，不要因為猶豫而錯失良機。',
    nobleZodiac: '天蠍座',
    luckyColor: { name: '暗紅', hex: '#660000' },
    luckyNumber: 4,
    scores: {
      overall: { stars: 3, text: '運勢極佳，無論做什麼都能得心應手。' },
      love: { stars: 3, text: '感情甜蜜，適合共度浪漫時光。' },
      career: { stars: 3, text: '事業有重大突破，目標指日可待。' },
      wealth: { stars: 3, text: '財運亨通，有大筆進帳的可能。' }
    }
  },
  {
    id: 10,
    luck: '吉',
    title: '情投意合',
    poetry: '兩情長久時，朝暮亦相隨。',
    quote: '情感交流順暢，人際關係的和諧為你帶來正能量。',
    advice: '真誠待人，溫暖的言語能化解一切隔閡。',
    nobleZodiac: '雙魚座',
    luckyColor: { name: '玫瑰紅', hex: '#C21E56' },
    luckyNumber: 10,
    scores: {
      overall: { stars: 2, text: '心情愉悅，與周遭的人相處融洽。' },
      love: { stars: 3, text: '戀愛運極佳，彼此心意相通。' },
      career: { stars: 2, text: '職場氣氛良好，工作進展順利。' },
      wealth: { stars: 2, text: '財運穩定，適合進行日常消費。' }
    }
  },
  {
    id: 11,
    luck: '中吉',
    title: '步步高升',
    poetry: '欲窮千里目，更上一層樓。',
    quote: '事業運勢穩步上揚，過去的努力正逐漸轉化為成果。',
    advice: '設定更高的目標，挑戰自我的極限。',
    nobleZodiac: '射手座',
    luckyColor: { name: '酒紅', hex: '#722F37' },
    luckyNumber: 11,
    scores: {
      overall: { stars: 2, text: '積極向上的一天，努力終將獲得回報。' },
      love: { stars: 2, text: '感情穩定發展，適合共同學習新事物。' },
      career: { stars: 3, text: '職場競爭力強，能獲得上司的青睞。' },
      wealth: { stars: 2, text: '財運尚可，適合進行專業技能投資。' }
    }
  },
  {
    id: 12,
    luck: '小吉',
    title: '知足常樂',
    poetry: '淡泊明志遠，寧靜致遠深。',
    quote: '雖然沒有驚天動地的變化，但生活中的小確幸已足夠。',
    advice: '放慢腳步，感受生活中的細微美好。',
    nobleZodiac: '金牛座',
    luckyColor: { name: '磚紅', hex: '#CB4154' },
    luckyNumber: 12,
    scores: {
      overall: { stars: 2, text: '生活平穩，適合進行自我反思與放鬆。' },
      love: { stars: 2, text: '平淡的幸福，珍惜當下的陪伴。' },
      career: { stars: 2, text: '工作穩定，適合處理行政事務。' },
      wealth: { stars: 2, text: '財運平平，不宜過度消費。' }
    }
  },
  {
    id: 13,
    luck: '末吉',
    title: '蓄勢待發',
    poetry: '冬去春將至，花開自有時。',
    quote: '目前的停滯是為了更好的出發，請保持信心。',
    advice: '檢視過去的不足，重新調整策略。',
    nobleZodiac: '摩羯座',
    luckyColor: { name: '栗紅', hex: '#A52A2A' },
    luckyNumber: 13,
    scores: {
      overall: { stars: 2, text: '運勢處於低谷，但不代表失敗，請繼續努力。' },
      love: { stars: 1, text: '感情面臨考驗，需冷靜處理。' },
      career: { stars: 2, text: '工作進展緩慢，需多加留意細節。' },
      wealth: { stars: 2, text: '財運不佳，需謹慎理財。' }
    }
  },
  {
    id: 14,
    luck: '吉',
    title: '神清氣爽',
    poetry: '精神煥發處，氣象萬千新。',
    quote: '身心狀態極佳，處理事務效率高，充滿活力。',
    advice: '適合進行戶外活動或開始新的運動計畫。',
    nobleZodiac: '白羊座',
    luckyColor: { name: '火紅', hex: '#FF4500' },
    luckyNumber: 14,
    scores: {
      overall: { stars: 2, text: '充滿活力的一天，適合挑戰自我。' },
      love: { stars: 2, text: '感情生活豐富，適合約會。' },
      career: { stars: 2, text: '工作效率高，能迅速完成任務。' },
      wealth: { stars: 2, text: '財運尚可，適合購買運動器材。' }
    }
  },
  {
    id: 15,
    luck: '中吉',
    title: '洞若觀火',
    poetry: '智慧明燈照，前程萬里清。',
    quote: '判斷力精準，能看透事物的本質，適合做決策。',
    advice: '相信自己的直覺，但也要輔以理性的分析。',
    nobleZodiac: '處女座',
    luckyColor: { name: '灰紅', hex: '#996666' },
    luckyNumber: 15,
    scores: {
      overall: { stars: 2, text: '思維清晰，適合處理複雜的邏輯問題。' },
      love: { stars: 2, text: '理智對待感情，能看清彼此的需求。' },
      career: { stars: 2, text: '職場表現專業，能獲得同事的信任。' },
      wealth: { stars: 2, text: '財運穩定，適合進行精確的預算規劃。' }
    }
  },
  {
    id: 16,
    luck: '大吉',
    title: '吉星高照',
    poetry: '福祿隨身至，萬事盡如意。',
    quote: '今日是幸運之日，無論做什麼都能得到正向的回應。',
    advice: '大膽嘗試新事物，好運會伴隨左右。',
    nobleZodiac: '天秤座',
    luckyColor: { name: '翠紅', hex: '#FF4D4D' },
    luckyNumber: 16,
    scores: {
      overall: { stars: 3, text: '幸運女神眷顧，各方面都非常順利。' },
      love: { stars: 3, text: '感情生活多采多姿，驚喜不斷。' },
      career: { stars: 2, text: '工作進展神速，能獲得額外的資源。' },
      wealth: { stars: 3, text: '財運亨通，投資眼光精準。' }
    }
  },
  {
    id: 17,
    luck: '吉',
    title: '和諧共榮',
    poetry: '家人歡聚處，幸福長久時。',
    quote: '家庭與人際關係的和諧是你最強大的後盾。',
    advice: '多與親友溝通，分享彼此的心得與快樂。',
    nobleZodiac: '巨蟹座',
    luckyColor: { name: '暖紅', hex: '#FF6347' },
    luckyNumber: 17,
    scores: {
      overall: { stars: 2, text: '溫馨和諧的一天，適合家庭聚會。' },
      love: { stars: 3, text: '感情深厚，彼此支持。' },
      career: { stars: 2, text: '團隊合作愉快，能共同達成目標。' },
      wealth: { stars: 2, text: '財運平穩，適合購買家庭用品。' }
    }
  },
  {
    id: 18,
    luck: '中吉',
    title: '自信從容',
    poetry: '天生我材用，千金散復來。',
    quote: '展現出強大的個人魅力，你的專業能力正受到認可。',
    advice: '在公開場合勇敢表達觀點，你會獲得支持。',
    nobleZodiac: '獅子座',
    luckyColor: { name: '金紅', hex: '#D4AF37' },
    luckyNumber: 18,
    scores: {
      overall: { stars: 2, text: '自信滿滿的一天，適合展現才華。' },
      love: { stars: 2, text: '個人魅力提升，吸引異性目光。' },
      career: { stars: 3, text: '職場表現亮眼，能主導重要專案。' },
      wealth: { stars: 2, text: '財運尚可，適合進行自我投資。' }
    }
  },
  {
    id: 19,
    luck: '小吉',
    title: '雲淡風輕',
    poetry: '清風拂面過，明月照心間。',
    quote: '心情平靜如水，適合沉思與自我對話。',
    advice: '遠離喧囂，給自己一段獨處的時間。',
    nobleZodiac: '雙魚座',
    luckyColor: { name: '淡紅', hex: '#F08080' },
    luckyNumber: 19,
    scores: {
      overall: { stars: 2, text: '心情平靜，適合進行心靈成長。' },
      love: { stars: 2, text: '溫柔的相處，享受寧靜。' },
      career: { stars: 2, text: '工作壓力減輕，適合處理瑣碎事務。' },
      wealth: { stars: 2, text: '財運平平，知足常樂。' }
    }
  },
  {
    id: 20,
    luck: '末吉',
    title: '穩紮穩打',
    poetry: '千里始足下，持之以恆成。',
    quote: '雖然進度緩慢，但每一步都走得非常踏實。',
    advice: '不要急於求成，基礎的穩固才是長久之計。',
    nobleZodiac: '金牛座',
    luckyColor: { name: '土紅', hex: '#A0522D' },
    luckyNumber: 20,
    scores: {
      overall: { stars: 2, text: '運勢平平，但只要堅持，終會成功。' },
      love: { stars: 2, text: '感情穩定，需多加經營。' },
      career: { stars: 2, text: '工作進展緩慢，需耐心等待。' },
      wealth: { stars: 2, text: '財運穩定，適合儲蓄。' }
    }
  },
  {
    id: 21,
    luck: '吉',
    title: '意外之喜',
    poetry: '春風忽傳訊，驚喜到門前。',
    quote: '平凡的日子裡會出現令人愉悅的小插曲。',
    advice: '保持開放的心態，迎接生活中的不期而遇。',
    nobleZodiac: '雙子座',
    luckyColor: { name: '鮮紅', hex: '#FF0000' },
    luckyNumber: 21,
    scores: {
      overall: { stars: 2, text: '驚喜不斷的一天，適合嘗試新事物。' },
      love: { stars: 2, text: '感情生活有新進展。' },
      career: { stars: 2, text: '職場有意外的機會。' },
      wealth: { stars: 3, text: '財運佳，有意外之財。' }
    }
  },
  {
    id: 22,
    luck: '中吉',
    title: '乘風破浪',
    poetry: '長風破浪時，直掛雲帆行。',
    quote: '勇氣與決心將帶領你突破目前的瓶頸。',
    advice: '不要畏懼困難，挑戰正是成長的階梯。',
    nobleZodiac: '射手座',
    luckyColor: { name: '深絳', hex: '#4A0404' },
    luckyNumber: 22,
    scores: {
      overall: { stars: 2, text: '充滿挑戰的一天，勇往直前。' },
      love: { stars: 2, text: '感情需要勇氣去突破。' },
      career: { stars: 3, text: '事業有重大突破。' },
      wealth: { stars: 2, text: '財運尚可，適合冒險投資。' }
    }
  },
  {
    id: 23,
    luck: '大吉',
    title: '心想事成',
    poetry: '心之所向處，皆是繁華景。',
    quote: '你的願望正逐漸具象化，宇宙正全力支持你的計畫。',
    advice: '保持正向思考，你的信念將創造現實。',
    nobleZodiac: '水瓶座',
    luckyColor: { name: '紫紅', hex: '#800080' },
    luckyNumber: 23,
    scores: {
      overall: { stars: 3, text: '夢想成真的一天，萬事如意。' },
      love: { stars: 2, text: '感情生活如願以償。' },
      career: { stars: 3, text: '事業達成預期目標。' },
      wealth: { stars: 2, text: '財運穩定，適合長期規劃。' }
    }
  },
  {
    id: 24,
    luck: '吉',
    title: '得道多助',
    poetry: '貴人引路處，萬事盡亨通。',
    quote: '你的誠信與專業贏得了他人的信任，助力隨之而來。',
    advice: '感恩身邊的夥伴，良好的關係需要長期經營。',
    nobleZodiac: '天蠍座',
    luckyColor: { name: '血紅', hex: '#8A0303' },
    luckyNumber: 24,
    scores: {
      overall: { stars: 2, text: '貴人運旺盛，多向他人請教。' },
      love: { stars: 2, text: '感情獲得親友支持。' },
      career: { stars: 2, text: '職場獲得有力支持。' },
      wealth: { stars: 2, text: '財運平穩，適合合作投資。' }
    }
  },
  {
    id: 25,
    luck: '中吉',
    title: '豁然開朗',
    poetry: '烏雲散盡處，陽光灑心田。',
    quote: '困擾已久的問題終於迎刃而解，心情豁然開朗。',
    advice: '放下過去的包袱，輕裝上陣。',
    nobleZodiac: '獅子座',
    luckyColor: { name: '亮紅', hex: '#FF3333' },
    luckyNumber: 25,
    scores: {
      overall: { stars: 2, text: '心情舒暢，適合重新出發。' },
      love: { stars: 2, text: '感情誤會冰釋。' },
      career: { stars: 2, text: '職場難題迎刃而解。' },
      wealth: { stars: 2, text: '財運回升。' }
    }
  },
  {
    id: 26,
    luck: '小吉',
    title: '簡約生活',
    poetry: '大道至簡處，心安理自得。',
    quote: '減少不必要的慾望，你會發現生活原本就很美好。',
    advice: '進行一次環境或心靈的斷捨離。',
    nobleZodiac: '處女座',
    luckyColor: { name: '粉紅', hex: '#FFC0CB' },
    luckyNumber: 26,
    scores: {
      overall: { stars: 2, text: '簡約而不簡單，享受純粹。' },
      love: { stars: 2, text: '純真的感情。' },
      career: { stars: 2, text: '工作流程簡化，效率提升。' },
      wealth: { stars: 2, text: '財運平平，節流為上。' }
    }
  },
  {
    id: 27,
    luck: '末吉',
    title: '耐心守候',
    poetry: '欲速則不達，穩步自成真。',
    quote: '不要被眼前的緩慢所迷惑，根基正在悄悄壯大。',
    advice: '專注於過程，結果自然會水到渠成。',
    nobleZodiac: '摩羯座',
    luckyColor: { name: '褐紅', hex: '#8E443D' },
    luckyNumber: 27,
    scores: {
      overall: { stars: 2, text: '耐心是成功的關鍵。' },
      love: { stars: 1, text: '感情需要時間沉澱。' },
      career: { stars: 2, text: '工作需穩紮穩打。' },
      wealth: { stars: 2, text: '財運需長期觀察。' }
    }
  },
  {
    id: 28,
    luck: '吉',
    title: '匠心獨具',
    poetry: '奇思妙想處，妙筆生花時。',
    quote: '你的獨特見解將在今日發揮關鍵作用。',
    advice: '不要害怕與眾不同，獨特性是你的競爭力。',
    nobleZodiac: '水瓶座',
    luckyColor: { name: '霓紅', hex: '#FF007F' },
    luckyNumber: 28,
    scores: {
      overall: { stars: 2, text: '展現獨特魅力的一天。' },
      love: { stars: 2, text: '感情生活有新意。' },
      career: { stars: 3, text: '職場表現獨樹一格。' },
      wealth: { stars: 2, text: '財運尚可。' }
    }
  },
  {
    id: 29,
    luck: '中吉',
    title: '溫柔力量',
    poetry: '良言三冬暖，溫柔化堅冰。',
    quote: '以柔克剛是今日的處事哲學，溫和的態度能解決難題。',
    advice: '展現你的同理心，這會讓你贏得更多尊重。',
    nobleZodiac: '雙魚座',
    luckyColor: { name: '桃紅', hex: '#FF69B4' },
    luckyNumber: 29,
    scores: {
      overall: { stars: 2, text: '溫柔待人，萬事皆順。' },
      love: { stars: 3, text: '感情甜蜜溫馨。' },
      career: { stars: 2, text: '職場溝通順暢。' },
      wealth: { stars: 2, text: '財運穩定。' }
    }
  },
  {
    id: 30,
    luck: '大吉',
    title: '圓滿達成',
    poetry: '天時地利合，福星照前程。',
    quote: '今日事事順心，計畫圓滿達成，是值得慶祝的一天。',
    advice: '總結經驗，為下一個階段做準備。',
    nobleZodiac: '射手座',
    luckyColor: { name: '金絳', hex: '#990000' },
    luckyNumber: 30,
    scores: {
      overall: { stars: 3, text: '圓滿的一天，收穫豐碩。' },
      love: { stars: 3, text: '感情開花結果。' },
      career: { stars: 3, text: '事業達成里程碑。' },
      wealth: { stars: 3, text: '財運亨通。' }
    }
  }
];
