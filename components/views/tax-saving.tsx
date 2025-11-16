"use client"

import { ArrowLeft, Zap } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface TaxSavingViewProps {
  onBack: () => void
}

const taxSavingOptions = [
  {
    name: "つみたてNISA",
    amount: "¥0",
    maxLimit: "¥120万",
    invested: 0,
    return: "12～15%",
    icon: "📊",
  },
  {
    name: "iDeCo（個人確定拠出年金）",
    amount: "¥50,000",
    maxLimit: "¥144万",
    invested: 50000,
    return: "10～12%",
    icon: "🏦",
  },
  {
    name: "生命保険（死亡保障）",
    amount: "¥200,000",
    maxLimit: "¥250万",
    invested: 200000,
    return: "保障",
    icon: "🛡️",
  },
  {
    name: "住宅ローン控除",
    amount: "¥250,000",
    maxLimit: "¥250万",
    invested: 250000,
    return: "利息",
    icon: "🏠",
  },
]

const taxSavingsData = [
  { category: "基本税", amount: 180000 },
  { category: "つみたてNISA後", amount: 135000 },
  { category: "iDeCo後", amount: 120000 },
  { category: "保険控除後", amount: 105000 },
]

const recommendations = [
  {
    title: "つみたてNISA投資枠を最大化",
    description: "¥120万のつみたてNISA枠をまだ全て利用していません",
    savings: "¥37,200",
    status: "要対応",
    action: "投資を開始",
  },
  {
    title: "健康保険の検討",
    description: "生命保険料控除 ¥12万（自分）+ ¥12万（配偶者・親）が利用可能",
    savings: "¥7,440",
    status: "高優先度",
    action: "プラン確認",
  },
  {
    title: "iDeCo拠出額の増加",
    description: "追加で月¥5,000のiDeCoが利用可能（セクション80CCD）",
    savings: "¥15,600",
    status: "推奨",
    action: "増額申請",
  },
]

export default function TaxSavingView({ onBack }: TaxSavingViewProps) {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="flex items-center gap-4 p-4 pt-2">
          <button onClick={onBack} className="p-2 hover:bg-muted rounded-full">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">節税対策</h1>
            <p className="text-xs text-muted-foreground mt-1">税制優遇制度を活用</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Tax Summary Cards */}
        <div className="space-y-3">
          <div className="bg-gradient-to-br from-accent to-accent/60 rounded-2xl p-4 text-accent-foreground">
            <p className="text-sm opacity-90">節税可能額</p>
            <h2 className="text-3xl font-bold mt-2">¥60,240</h2>
            <p className="text-xs opacity-75 mt-2">すべての節税制度を活用時</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card border border-border rounded-xl p-3">
              <p className="text-xs text-muted-foreground">投資済み</p>
              <p className="text-xl font-bold text-foreground mt-1">¥500万</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-3">
              <p className="text-xs text-muted-foreground">支払税</p>
              <p className="text-xl font-bold text-primary mt-1">¥155,000</p>
            </div>
          </div>
        </div>

        {/* Tax Deduction Breakdown */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">節税効果の内訳</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={taxSavingsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="category" stroke="var(--color-muted-foreground)" fontSize={11} />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="amount" fill="var(--color-accent)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tax Saving Options */}
        <h3 className="font-semibold text-foreground px-1">節税制度のオプション</h3>
        <div className="space-y-3">
          {taxSavingOptions.map((option) => {
            const utilizationPercent =
              (option.invested / Number.parseFloat(option.maxLimit.replace(/[^0-9]/g, ""))) * 100
            return (
              <div key={option.name} className="bg-card border border-border rounded-2xl p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex gap-3">
                    <span className="text-2xl">{option.icon}</span>
                    <div>
                      <h4 className="font-semibold text-foreground">{option.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {option.invested > 0 ? "投資済み" : "未利用"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">{option.amount}</p>
                    <p className="text-xs text-accent">上限: {option.maxLimit}</p>
                  </div>
                </div>

                <div className="h-2 bg-muted rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-accent" style={{ width: `${Math.min(utilizationPercent, 100)}%` }}></div>
                </div>
                <p className="text-xs text-muted-foreground">{Math.round(utilizationPercent)}% 利用済み</p>
              </div>
            )
          })}
        </div>

        {/* AI Recommendations */}
        <h3 className="font-semibold text-foreground px-1 flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-500" />
          スマート節税提案
        </h3>
        <div className="space-y-3">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-foreground text-sm flex-1">{rec.title}</h4>
                <span className="text-xs px-2 py-1 rounded-full bg-accent/20 text-accent whitespace-nowrap ml-2">
                  {rec.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{rec.description}</p>
              <div className="flex justify-between items-center">
                <p className="text-sm font-semibold text-accent">節税額: {rec.savings}</p>
                <button className="text-xs text-accent font-semibold hover:text-accent/80">{rec.action} →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
