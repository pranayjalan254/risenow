"use client"

import { ArrowLeft, TrendingUp, Download, Share2, Zap } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface FundDetailViewProps {
  fundName: string | null
  onBack: () => void
}

const fundDetails: Record<string, any> = {
  "日興アセットマネジメント ブルーチップ": {
    oneYearReturn: "22.5%",
    threeYearReturn: "18.0% 年利",
    fiveYearReturn: "16.5% 年利",
    expense: "0.62%",
    nav: "¥562.35",
    aum: "¥254億",
    riskProfile: "中リスク",
    riskScore: 6.2,
    rating: 4.5,
    holdings: [
      { name: "三井住友フィナンシャル", weight: "5.5%" },
      { name: "トヨタ自動車", weight: "4.8%" },
      { name: "日立製作所", weight: "4.2%" },
      { name: "ソニーグループ", weight: "3.9%" },
      { name: "味の素", weight: "3.1%" },
    ],
    aiRecommendation:
      "このファンドはあなたのポートフォリオに適しています。配分を10%増やすことで全体のリターンが向上します。",
  },
  "SMBC日興証券 中型株式機会": {
    oneYearReturn: "28.3%",
    threeYearReturn: "22.5% 年利",
    fiveYearReturn: "19.8% 年利",
    expense: "0.78%",
    nav: "¥385.20",
    aum: "¥189億",
    riskProfile: "中高リスク",
    riskScore: 7.5,
    rating: 4.8,
    holdings: [
      { name: "オムロン", weight: "4.5%" },
      { name: "富士通", weight: "4.1%" },
      { name: "京セラ", weight: "3.8%" },
      { name: "セコム", weight: "3.5%" },
      { name: "村田製作所", weight: "3.2%" },
    ],
    aiRecommendation:
      "成長性が高いがボラティリティが大きいため、5年以上の投資期間に最適です。長期的な資産形成に有効です。",
  },
  "みずほ投信 マネーリザーブ": {
    oneYearReturn: "6.8%",
    threeYearReturn: "7.1% 年利",
    fiveYearReturn: "6.9% 年利",
    expense: "0.25%",
    nav: "¥2,156.80",
    aum: "¥423億",
    riskProfile: "低リスク",
    riskScore: 1.8,
    rating: 4.2,
    holdings: [
      { name: "国債", weight: "35%" },
      { name: "社債", weight: "40%" },
      { name: "短期国債", weight: "15%" },
      { name: "現金同等物", weight: "10%" },
    ],
    aiRecommendation:
      "緊急資金・短期資金に最適です。低リスク、安定収益です。最低3ヶ月分の緊急資金をここに保持してください。",
  },
}

const performanceData = [
  { month: "6月", value: 95, benchmark: 92 },
  { month: "7月", value: 98, benchmark: 94 },
  { month: "8月", value: 102, benchmark: 97 },
  { month: "9月", value: 108, benchmark: 100 },
  { month: "10月", value: 115, benchmark: 105 },
  { month: "11月", value: 122, benchmark: 108 },
]

export default function FundDetailView({ fundName, onBack }: FundDetailViewProps) {
  const details = fundName ? fundDetails[fundName] : null

  if (!details) {
    return <div className="p-4">ファンドが見つかりません</div>
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="flex items-center gap-3 p-4 pt-2">
          <button onClick={onBack} className="p-1 hover:bg-muted rounded-full">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">{fundName}</h1>
            <p className="text-xs text-muted-foreground">基準価額: {details.nav}</p>
          </div>
          <button className="p-2 hover:bg-muted rounded-full">
            <Share2 className="w-4 h-4 text-foreground" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Performance Overview */}
        <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xs text-muted-foreground mb-1">1年</p>
              <p className="text-xl font-bold text-accent">{details.oneYearReturn}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">3年</p>
              <p className="text-xl font-bold text-accent">{details.threeYearReturn}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">5年</p>
              <p className="text-xl font-bold text-accent">{details.fiveYearReturn}</p>
            </div>
          </div>
        </div>

        {/* Fund Info Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-1">信託報酬</p>
            <p className="font-semibold text-foreground">{details.expense}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-1">純資産総額</p>
            <p className="font-semibold text-foreground">{details.aum}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-1">リスクプロファイル</p>
            <p className="font-semibold text-foreground">{details.riskProfile}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-1">評価</p>
            <p className="font-semibold text-foreground">{"⭐".repeat(Math.floor(details.rating))}</p>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <h3 className="font-semibold text-foreground mb-4">パフォーマンス対ベンチマーク（6ヶ月）</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="value" stroke="var(--color-accent)" strokeWidth={2} name="ファンド" />
              <Line
                type="monotone"
                dataKey="benchmark"
                stroke="var(--color-muted-foreground)"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="ベンチマーク"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI Recommendation */}
        <div className="bg-accent/10 border border-accent/30 rounded-2xl p-4">
          <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            AI推奨
          </h3>
          <p className="text-sm text-foreground">{details.aiRecommendation}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 bg-accent hover:opacity-90 text-accent-foreground font-semibold py-3 rounded-xl transition-opacity flex items-center justify-center gap-2">
            <TrendingUp className="w-4 h-4" />
            今すぐ投資
          </button>
          <button className="flex-1 bg-primary hover:opacity-90 text-primary-foreground font-semibold py-3 rounded-xl transition-opacity flex items-center justify-center gap-2">
            <Download className="w-4 h-4" />
            積立を追加
          </button>
        </div>

        {/* Holdings */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <h3 className="font-semibold text-foreground mb-4">主要保有銘柄</h3>
          <div className="space-y-3">
            {details.holdings.map((holding: any, idx: number) => (
              <div key={holding.name}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-foreground">
                    {idx + 1}. {holding.name}
                  </span>
                  <span className="text-sm font-semibold text-primary">{holding.weight}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: holding.weight }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Download Documents */}
        <button className="w-full border-2 border-primary text-primary font-semibold py-3 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-2">
          <Download className="w-4 h-4" />
          ファンド資料をダウンロード
        </button>
      </div>
    </div>
  )
}
