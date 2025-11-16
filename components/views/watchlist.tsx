"use client"

import { TrendingUp, TrendingDown, Star, Plus } from 'lucide-react'
import { useState } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface WatchlistViewProps {
  onBack: () => void
}

const watchlist = [
  { symbol: "9984", name: "ソフトバンクグループ", price: "¥8,920", change: "+1.25%", changeAmount: "+110", isUp: true, volume: "2.5M" },
  { symbol: "7203", name: "トヨタ自動車", price: "¥2,450", change: "-0.85%", changeAmount: "-21", isUp: false, volume: "3.1M" },
  { symbol: "8306", name: "三井住友フィナンシャル", price: "¥5,210", change: "+0.10%", changeAmount: "+5", isUp: true, volume: "1.8M" },
  { symbol: "6501", name: "日立製作所", price: "¥8,750", change: "+2.15%", changeAmount: "+185", isUp: true, volume: "2.9M" },
  { symbol: "2802", name: "味の素", price: "¥4,280", change: "-0.60%", changeAmount: "-26", isUp: false, volume: "4.2M" },
]

const stockPerformanceData = [
  { time: "9:15", tcs: 8800, reliance: 2420, hdfc: 5180, infosys: 8650 },
  { time: "10:30", tcs: 8860, reliance: 2430, hdfc: 5200, infosys: 8680 },
  { time: "12:00", tcs: 8900, reliance: 2440, hdfc: 5210, infosys: 8720 },
  { time: "2:30", tcs: 8910, reliance: 2445, hdfc: 5215, infosys: 8740 },
  { time: "引値", tcs: 8920, reliance: 2450, hdfc: 5210, infosys: 8750 },
]

const aiInsights = [
  {
    symbol: "9984",
    sentiment: "強気",
    reason: "四半期決算好調、機関投資家の買い入れ増加",
    target: "¥9,500",
    confidence: "85%",
  },
  {
    symbol: "6501",
    sentiment: "強気",
    reason: "技術需要の増加、ガイダンス前向き、買いが続く",
    target: "¥9,200",
    confidence: "78%",
  },
  {
    symbol: "7203",
    sentiment: "中立",
    reason: "混合シグナル - 原油価格下落だが電動車イニシアチブは堅調",
    target: "¥2,520",
    confidence: "62%",
  },
]

export default function WatchlistView({ onBack }: WatchlistViewProps) {
  const [selectedStock, setSelectedStock] = useState<string | null>(null)

  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="flex items-center gap-3 p-4 pt-2 mb-3">
          <button onClick={onBack} className="p-1 hover:bg-muted rounded-full">
            ← 戻る
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">市場ウォッチリスト</h1>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 pb-4">
          <input
            type="text"
            placeholder="銘柄コード、ETF、IPOを検索..."
            className="w-full bg-input text-foreground placeholder-muted-foreground rounded-xl px-4 py-2 text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Market Index Card */}
        <div className="bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="text-sm text-muted-foreground mb-1">日経225</p>
              <p className="text-3xl font-bold text-foreground">33,450.25</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-semibold text-destructive flex items-center gap-1 justify-end">
                <TrendingDown className="w-5 h-5" />
                -0.15%
              </p>
              <p className="text-xs text-muted-foreground mt-1">-50ポイント</p>
            </div>
          </div>
        </div>

        {/* Market Performance Chart */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <h3 className="font-semibold text-foreground mb-4">本日の市場動向</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={stockPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="tcs" stroke="var(--color-accent)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="infosys" stroke="var(--color-primary)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insights Section */}
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground px-1">AI市場インサイト</h3>
          {aiInsights.map((insight) => (
            <div
              key={insight.symbol}
              className="bg-card border border-accent/30 rounded-xl p-3 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-foreground">{insight.symbol}</h4>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${insight.sentiment === "強気" ? "bg-accent/20 text-accent" : "bg-muted/20 text-muted-foreground"}`}
                  >
                    {insight.sentiment}
                  </span>
                </div>
                <span className="text-xs font-semibold text-muted-foreground">信頼度: {insight.confidence}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{insight.reason}</p>
              <p className="text-xs font-semibold text-accent">目標: {insight.target}</p>
            </div>
          ))}
        </div>

        {/* Watchlist Items */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">ウォッチリスト</h3>
          <div className="space-y-3">
            {watchlist.map((item) => (
              <button
                key={item.symbol}
                onClick={() => setSelectedStock(item.symbol)}
                className="w-full bg-card border border-border rounded-2xl p-4 hover:shadow-md hover:border-primary transition-all text-left"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{item.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{item.symbol} • 出来高: {item.volume}</p>
                  </div>
                  <button className="p-2 hover:bg-muted rounded-full">
                    <Star className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="font-semibold text-foreground text-lg">{item.price}</p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-sm font-bold flex items-center gap-1 ${item.isUp ? "text-accent" : "text-destructive"}`}
                    >
                      {item.isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {item.change}
                    </p>
                    <p className={`text-xs ${item.isUp ? "text-accent" : "text-destructive"}`}>{item.changeAmount}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Add More to Watchlist */}
        <button className="w-full border-2 border-primary text-primary font-semibold py-3 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" />
          ウォッチリストに追加
        </button>
      </div>
    </div>
  )
}
