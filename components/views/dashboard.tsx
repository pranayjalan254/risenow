"use client"

import { Bell, TrendingUp } from 'lucide-react'
import { useState, useEffect } from "react"
import InvestmentPopup from "@/components/investment-popup"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface DashboardViewProps {
  onWatchlistClick: () => void
}

const portfolioChartData = [
  { month: "1月", value: 3800000 },
  { month: "2月", value: 4200000 },
  { month: "3月", value: 4500000 },
  { month: "4月", value: 4800000 },
  { month: "5月", value: 5100000 },
  { month: "6月", value: 5250000 },
]

const allocationData = [
  { name: "国内株式", value: 75, fill: "var(--color-accent)" },
  { name: "債券", value: 15, fill: "var(--color-primary)" },
  { name: "現金", value: 10, fill: "var(--color-muted)" },
]

const aiRecommendations = [
  {
    icon: "📈",
    title: "国内株式の割合を増やしましょう",
    description: "あなたの年齢と目標から、80%の株式配分が適切です",
    action: "リバランス",
  },
  {
    icon: "💡",
    title: "国際ファンドの多様化",
    description: "世界市場への露出が5%のみ。10～15%の追加を検討してください",
    action: "検索",
  },
  {
    icon: "⚠️",
    title: "債券ファンドのパフォーマンスを確認",
    description: "あなたのマネー・マーケット・ファンドがベンチマークを下回っています",
    action: "確認",
  },
]

const stockRecommendations = [
  {
    name: "トヨタ自動車",
    ticker: "7203",
    price: "¥2,450",
    change: "+2.5%",
    reason: "強い運動量、ポジティブなテクニカルセットアップ",
    rating: "買い",
    target: "¥2,680",
  },
  {
    name: "ソフトバンクグループ",
    ticker: "9984",
    price: "¥8,920",
    change: "+1.8%",
    reason: "IT業界の回復、安定した収益",
    rating: "買い",
    target: "¥9,500",
  },
  {
    name: "ファーストリテイリング",
    ticker: "9983",
    price: "¥28,450",
    change: "-0.5%",
    reason: "整理段階、強い基礎体力",
    rating: "保ち",
    target: "¥30,200",
  },
]

export default function DashboardView({ onWatchlistClick }: DashboardViewProps) {
  const [scrolled, setScrolled] = useState(false)
  const [showInvestPopup, setShowInvestPopup] = useState(false)

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement
      setScrolled(target.scrollTop > 0)
    }

    const parent = document.querySelector("main")
    parent?.addEventListener("scroll", handleScroll)
    return () => parent?.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="w-full">
      {/* Header */}
      <div
        className={`sticky top-0 z-40 transition-all ${
          scrolled ? "bg-card shadow-sm border-b border-border" : "bg-background"
        }`}
      >
        <div className="flex justify-between items-center p-4 pt-2">
          <div>
            <h1 className="text-xl font-bold text-foreground">Rise Now</h1>
            <p className="text-xs text-muted-foreground">投資管理ハブ</p>
          </div>
          <div className="flex gap-3">
            <button className="p-2 hover:bg-muted rounded-full">
              <Bell className="w-5 h-5 text-foreground" />
            </button>
            <button onClick={onWatchlistClick} className="p-2 hover:bg-muted rounded-full">
              <TrendingUp className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Portfolio Value Card */}
        <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-6 text-primary-foreground shadow-lg">
          <p className="text-sm opacity-90 mb-2">総ポートフォリオ価値</p>
          <h2 className="text-3xl font-bold mb-1">¥5,250,000</h2>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold">+¥852,000</span>
            <span className="text-sm opacity-90">(19.4%)</span>
          </div>
          <p className="text-xs opacity-75 mt-3">設定以来・最終更新: 2025年11月12日</p>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => setShowInvestPopup(true)}
            className="flex-1 bg-accent hover:opacity-90 text-accent-foreground font-semibold py-3 rounded-xl transition-opacity"
          >
            今すぐ投資
          </button>
          <button className="flex-1 bg-primary hover:opacity-90 text-primary-foreground font-semibold py-3 rounded-xl transition-opacity">
            出金
          </button>
        </div>

        {/* Portfolio Performance Chart */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">ポートフォリオ成長（6ヶ月）</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={portfolioChartData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0} />
                </linearGradient>
              </defs>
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
              <Area
                type="monotone"
                dataKey="value"
                stroke="var(--color-accent)"
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Asset Allocation */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">資産配分</h3>
          <div className="flex gap-6 items-center">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={55}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {allocationData.map((item) => (
                <div key={item.name} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="font-semibold text-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-foreground px-1">株式推奨</h3>
          <div className="space-y-3">
            {stockRecommendations.map((stock) => (
              <div
                key={stock.ticker}
                className="bg-card border border-border rounded-2xl p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{stock.name}</h4>
                    <p className="text-xs text-muted-foreground">{stock.ticker}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      stock.rating === "買い" ? "bg-accent/20 text-accent" : "bg-muted/20 text-muted-foreground"
                    }`}
                  >
                    {stock.rating}
                  </span>
                </div>

                <div className="flex justify-between items-center mb-2">
                  <div>
                    <p className="text-lg font-bold text-foreground">{stock.price}</p>
                    <p
                      className={`text-xs font-semibold ${stock.change.includes("+") ? "text-accent" : "text-destructive"}`}
                    >
                      {stock.change}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">目標</p>
                    <p className="font-semibold text-foreground">{stock.target}</p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground border-t border-border pt-2">{stock.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights & Recommendations */}
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground px-1">AI搭載のインサイト</h3>
          {aiRecommendations.map((rec, idx) => (
            <div
              key={idx}
              className="bg-card border border-accent/30 rounded-2xl p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-3 mb-2">
                <span className="text-2xl">{rec.icon}</span>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground text-sm">{rec.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{rec.description}</p>
                </div>
              </div>
              <button className="mt-2 text-xs font-semibold text-accent hover:text-accent/80 transition-colors">
                {rec.action} →
              </button>
            </div>
          ))}
        </div>
      </div>

      <InvestmentPopup
        isOpen={showInvestPopup}
        onClose={() => setShowInvestPopup(false)}
        title="今すぐ投資"
        productType="default"
      />
    </div>
  )
}
