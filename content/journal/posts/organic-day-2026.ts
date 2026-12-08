import type { Post } from "../types";

/* 有機農業の日 notice, 2026-12-08 to 2026-12-13 (period sent to MAFF on 2026-12-05 from info@).
   Facts: docs/strategy/claims-ledger.md rows 3, 4, 5 (certificate) and the MAFF 4,897 t figure (yuuki-563.pdf).
   No ranking, no "1.4%", no claim that MAFF lists, certifies or recommends us. */
const post: Post = {
  slug: "organic-day-2026",
  category: "オーガニック",
  title: "12月8日は有機農業の日。有機JASマークを読む",
  metaTitle: "有機農業の日 2026｜有機JASマークとコーヒー",
  description:
    "12月8日は「有機農業の日」です。SNöBIとTokyo Coffeeは12月8日から13日まで、両オンラインショップで有機JASマークの見方と、有機JASのコーヒーを紹介します。",
  keyword: "有機農業の日",
  related: ["有機農業の日 コーヒー", "有機JASマーク 見方"],
  published: "2026-12-08",
  updated: "2026-12-08",
  lead: "12月8日は「有機農業の日」です。SNöBIとTokyo Coffeeは12月13日まで、有機JASマークの見方と、有機JASのコーヒーを紹介します。",
  sections: [
    {
      h2: "有機農業の日とは",
      blocks: [
        {
          p: "12月8日は「有機農業の日」です。農林水産省は、この日を中心に、有機農業と有機食品を知ってもらう取り組みを呼びかけています。",
        },
        {
          p: "SNöBIを手がけるTokyo Coffee（株式会社ローグトレード）も、この趣旨に賛同し、12月8日から12月13日まで、SNöBIとTokyo Coffeeのオンラインショップでお知らせをしています。",
        },
      ],
    },
    {
      h2: "有機JASマークは、3か所で読む",
      blocks: [
        {
          p: "有機JASマークは、有機JASの規格に合っていることを示す印です。マークがなければ、農産物と加工食品に「有機」「オーガニック」とは表示できません。",
        },
        {
          list: [
            "図柄：有機JASマークそのもの",
            "認証機関名：マークの下に入る、事業者を認証した登録認証機関の名前",
            "一括表示：名称と原材料名に入る「有機」の文字（例：原材料名 有機コーヒー豆）",
          ],
        },
        { read: "jas-mark" },
      ],
    },
    {
      h2: "私たちの認証",
      blocks: [
        {
          p: "株式会社ローグトレードは、有機加工食品の生産行程管理者として有機JASの認証を受けています。認証番号は13OGP-2001です。",
        },
        {
          p: "現在の認証書は2020年4月30日付で、2026年7月から日本農林規格認証アライアンス（JASCERT）が認証機関です。東久留米の焙煎所は、有機と有機でない豆の両方を扱う施設として認証を受けています。",
        },
      ],
    },
    {
      h2: "数字で見る",
      blocks: [
        {
          p: "2024年度に、日本向けに出荷された有機JASのコーヒー生豆は4,897トンでした（農林水産省「令和6年度 認証事業者に係る格付実績」）。",
        },
      ],
    },
    {
      h2: "期間中のお問い合わせ",
      blocks: [
        {
          note: "この取り組みは、農林水産省「有機農業の日」の趣旨に賛同して行うものです。農林水産省が当社を認証・推薦するものではありません。",
        },
        { p: "お問い合わせ：042-420-1882／info@tokyocoffee.jp" },
      ],
    },
  ],
  products: ["peru", "ethiopia-guji", "colombia-huila", "mexico-chiapas-decaf"],
  cover: "160",
  coverAlt:
    "焙煎所の生豆の棚。手前の麻袋に、有機JASマークと認証機関名「Control Union Certifications」が印刷されている",
  sources: [
    { label: "農林水産省「有機農業の日」" },
    {
      label: "農林水産省「令和6年度 認証事業者に係る格付実績」",
      url: "https://www.maff.go.jp/j/jas/jas_kikaku/attach/pdf/yuuki-563.pdf",
    },
    { label: "Tokyo Coffeeの有機JAS認証書（認証番号13OGP-2001、2020年4月30日付）" },
    { label: "SNöBIの商品情報（content/products.ts）" },
  ],
};

export default post;
