"use client"

import { useState } from "react"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ArrowLeft, TrendingUp, AlertCircle, CheckCircle, Clock, Zap, X } from 'lucide-react'

interface ETGeniusViewProps {
  onBack?: () => void
}

// Sample portfolio allocation data
const allocationData = [
  { name: "国内株式", value: 45, color: "#003366" },
  { name: "海外株式", value: 20, color: "#00A86B" },
  { name: "金", value: 15, color: "#FFD700" },
  { name: "債券", value: 20, color: "#B0C4DE" },
]

// Portfolio performance data
const performanceData = [
  { month: "1月", genius: 4.2, benchmark: 3.8 },
  { month: "2月", genius: 5.1, benchmark: 4.6 },
  { month: "3月", genius: 6.3, benchmark: 5.2 },
  { month: "4月", genius: 7.8, benchmark: 6.1 },
  { month: "5月", genius: 9.2, benchmark: 7.3 },
  { month: "6月", genius: 10.5, benchmark: 8.9 },
]

// Monthly rebalancing data
const rebalancingData = [
  { month: "1月", action: "増加", change: "株式 +5%", impact: "ポジティブ" },
  { month: "2月", action: "削減", change: "株式 -3%", impact: "ポジティブ" },
  { month: "3月", action: "増加", change: "金 +4%", impact: "ポジティブ" },
  { month: "4月", action: "維持", change: "変更なし", impact: "中立" },
  { month: "5月", action: "リバランス", change: "債券 +2%", impact: "ポジティブ" },
  { month: "6月", action: "増加", change: "株式 +3%", impact: "ポジティブ" },
]

// Portfolio options
const geniusPortfolios = [
  {
    id: "aggressive",
    name: "アグレッシブ成長",
    risk: "高",
    allocation: [
      { name: "株式", value: 80 },
      { name: "債券", value: 20 },
    ],
    returns: "12～15%",
    description: "長期投資で高いリスク許容度のある投資家向け",
  },
  {
    id: "balanced",
    name: "バランス型",
    risk: "中",
    allocation: [
      { name: "株式", value: 60 },
      { name: "金", value: 10 },
      { name: "債券", value: 30 },
    ],
    returns: "8～10%",
    description: "バランスの取れた成長と安定性を求める投資家向け",
  },
  {
    id: "conservative",
    name: "保守型",
    risk: "低",
    allocation: [
      { name: "株式", value: 30 },
      { name: "金", value: 10 },
      { name: "債券", value: 60 },
    ],
    returns: "5～7%",
    description: "資本保全と適度な成長を求める投資家向け",
  },
]

export default function ETGeniusView({ onBack }: ETGeniusViewProps) {
  const [selectedPortfolio, setSelectedPortfolio] = useState("balanced")
  const [showAllocation, setShowAllocation] = useState(false)
  const [showInvestmentDialog, setShowInvestmentDialog] = useState(false)
  const [showRebalanceDialog, setShowRebalanceDialog] = useState(false)

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-2">
          {onBack && (
            <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h1 className="text-2xl font-bold">Rise Genius</h1>
            <p className="text-sm text-white/80">AI搭載マルチアセット投資ソリューション</p>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="text-sm text-muted-foreground">現在のポートフォリオ</div>
              <div className="text-2xl font-bold text-primary mt-2">¥4,750万</div>
              <div className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-5 h-5" />
                +10.5% YTD
              </div>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="text-sm text-muted-foreground">ベンチマーク比パフォーマンス</div>
              <div className="text-2xl font-bold text-green-600 mt-2">+1.6%</div>
              <div className="text-xs text-muted-foreground mt-1">ベンチマークを上回っています</div>
            </CardContent>
          </Card>
        </div>

        {/* Current Allocation */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">現在のアセット配分</CardTitle>
            <CardDescription>複数のアセットクラスにわたる多様化されたポートフォリオ</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: { label: "配分", color: "hsl(var(--chart-1))" },
              }}
              className="h-64"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Performance vs Benchmark */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">パフォーマンス分析</CardTitle>
            <CardDescription>6ヶ月間のポートフォリオパフォーマンス比較</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                genius: { label: "Rise Geniusポートフォリオ", color: "#003366" },
                benchmark: { label: "市場ベンチマーク", color: "#B0C4DE" },
              }}
              className="w-full h-64 md:h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData} margin={{ top: 5, right: 15, left: -5, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} width={35} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Line type="monotone" dataKey="genius" stroke="#003366" name="Rise Geniusポートフォリオ" strokeWidth={2} />
                  <Line type="monotone" dataKey="benchmark" stroke="#B0C4DE" name="市場ベンチマーク" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Monthly Rebalancing Updates */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-600" />
              月次リバランスアップデート
            </CardTitle>
            <CardDescription>市場環境に基づくAI駆動のポートフォリオ調整</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {rebalancingData.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between p-3 bg-muted/50 rounded-lg border border-border/50"
                >
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{item.month}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {item.action}: {item.change}
                    </div>
                  </div>
                  <div
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      item.impact === "ポジティブ" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.impact}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Risk Management */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              リスク管理
            </CardTitle>
            <CardDescription>ポートフォリオの健全性とリスク指標</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">リスクレベル</span>
                  <span className="text-sm font-semibold text-primary">中 (4.2/10)</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-yellow-500 h-2 rounded-full w-1/2" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">ボラティリティ指数</span>
                  <span className="text-sm font-semibold text-primary">12.3%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-yellow-500 h-2 rounded-full w-2/5" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">多様性スコア</span>
                  <span className="text-sm font-semibold text-green-600">9.1/10</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full w-11/12" />
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg flex gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-medium text-green-900">ポートフォリオ ステータス: 健全</div>
                <div className="text-xs text-green-800">
                  ポートフォリオは十分に分散化されており、リスク範囲内です
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available Portfolios */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">ポートフォリオを選択</CardTitle>
            <CardDescription>12種類の多様化されたGeniusポートフォリオから選択</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {geniusPortfolios.map((portfolio) => (
              <div
                key={portfolio.id}
                onClick={() => setSelectedPortfolio(portfolio.id)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedPortfolio === portfolio.id
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold">{portfolio.name}</h3>
                    <p className="text-xs text-muted-foreground">{portfolio.description}</p>
                  </div>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-full ${
                      portfolio.risk === "高"
                        ? "bg-red-100 text-red-700"
                        : portfolio.risk === "中"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                    }`}
                  >
                    {portfolio.risk} リスク
                  </span>
                </div>

                <div className="text-xs text-muted-foreground mb-3">期待リターン: {portfolio.returns}</div>

                <div className="flex gap-2 flex-wrap">
                  {portfolio.allocation.map((item, idx) => (
                    <span key={idx} className="text-xs bg-muted px-2 py-1 rounded">
                      {item.name}: {item.value}%
                    </span>
                  ))}
                </div>

                {selectedPortfolio === portfolio.id && (
                  <button 
                    onClick={() => setShowInvestmentDialog(true)}
                    className="w-full mt-4 bg-primary text-white py-2 rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
                  >
                    投資を開始
                  </button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              AI推奨事項
            </CardTitle>
            <CardDescription>市場分析に基づくパーソナライズされた提案</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                title: "ポートフォリオをリバランスしてください",
                description: "市場が動いています。目標配分を維持するためにリバランスを検討してください。",
                impact: "リターンを0.8%増加させる可能性があります",
              },
              {
                title: "海外投資の露出を増やす",
                description: "海外市場が強い成長を示しています。配分の増加を検討してください。",
                impact: "追加で2～3%のリターン可能性",
              },
              {
                title: "利益を確定してください",
                description: "株式は良好なパフォーマンスを示しています。利益確定を検討してください。",
                impact: "利益を確保しリスクを低減",
              },
            ].map((rec, idx) => (
              <div key={idx} className="p-4 bg-muted/50 rounded-lg border border-border/50">
                <div className="font-semibold text-sm mb-1">{rec.title}</div>
                <p className="text-xs text-muted-foreground mb-2">{rec.description}</p>
                <div className="text-xs text-green-600 font-medium">{rec.impact}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Next Rebalancing */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              次のリバランス予定
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm text-muted-foreground mb-1">予定日</div>
                <div className="text-lg font-bold">2024年7月5日</div>
              </div>
              <button 
                onClick={() => setShowRebalanceDialog(true)}
                className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                プランを表示
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Investment Dialog Modal */}
      {showInvestmentDialog && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center">
          <div className="bg-background w-full sm:max-w-md rounded-t-2xl sm:rounded-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">投資を開始</h2>
              <button
                onClick={() => setShowInvestmentDialog(false)}
                className="p-1 hover:bg-muted rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">投資額 (¥)</label>
                <input
                  type="number"
                  placeholder="100,000"
                  className="w-full mt-2 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="text-sm font-medium">投資方法</label>
                <div className="space-y-2 mt-2">
                  <label className="flex items-center gap-2 p-2 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                    <input type="radio" name="method" defaultChecked className="w-4 h-4" />
                    <span className="text-sm">一度のみ投資</span>
                  </label>
                  <label className="flex items-center gap-2 p-2 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                    <input type="radio" name="method" className="w-4 h-4" />
                    <span className="text-sm">毎月SIP</span>
                  </label>
                </div>
              </div>

              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="text-sm text-muted-foreground">ポートフォリオ</div>
                <div className="font-semibold mt-1">{geniusPortfolios.find(p => p.id === selectedPortfolio)?.name}</div>
                <div className="text-xs text-muted-foreground mt-2">
                  {geniusPortfolios.find(p => p.id === selectedPortfolio)?.description}
                </div>
              </div>

              <label className="flex items-start gap-2 p-2">
                <input type="checkbox" className="w-4 h-4 mt-1" defaultChecked />
                <span className="text-xs text-muted-foreground">
                  利用規約に同意しています
                </span>
              </label>

              <button className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                投資を確認
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rebalancing Plan Dialog Modal */}
      {showRebalanceDialog && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center">
          <div className="bg-background w-full sm:max-w-md rounded-t-2xl sm:rounded-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">リバランス計画</h2>
              <button
                onClick={() => setShowRebalanceDialog(false)}
                className="p-1 hover:bg-muted rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3 border border-border rounded-lg">
                <div className="font-semibold text-sm mb-2">予定日: 2024年7月5日</div>
                <div className="text-xs text-muted-foreground">推定処理時間: 1～2営業日</div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-semibold">提案される調整:</div>
                {[
                  { asset: "国内株式", current: "45%", proposed: "48%", change: "+3%" },
                  { asset: "海外株式", current: "20%", proposed: "18%", change: "-2%" },
                  { asset: "金", current: "15%", proposed: "14%", change: "-1%" },
                  { asset: "債券", current: "20%", proposed: "20%", change: "0%" },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 bg-muted/50 rounded-lg">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">{item.asset}</span>
                      <span className={`text-xs font-bold ${item.change.startsWith('+') ? 'text-red-600' : item.change.startsWith('-') ? 'text-green-600' : 'text-muted-foreground'}`}>
                        {item.change}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.current} → {item.proposed}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="text-sm font-medium text-green-900 mb-1">予想インパクト</div>
                <div className="text-xs text-green-800">
                  このリバランスで年間リターンが0.5～1.0%改善される可能性があります
                </div>
              </div>

              <button className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                リバランスを承認
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
