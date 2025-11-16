"use client"
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts"
import { useState } from "react"
import InvestmentPopup from "@/components/investment-popup"

interface InvestmentsViewProps {
  onFundClick: (fundName: string) => void
}

const funds = [
  {
    name: "日興アセットマネジメント ブルーチップ",
    current: "¥1,500,000",
    invested: "¥1,200,000",
    gain: "+¥300,000",
    gainPercent: "25.0%",
    category: "大型株式",
    monthlyReturn: 2.1,
    benchmark: "日経225",
  },
  {
    name: "SMBC日興証券 中型株式機会",
    current: "¥2,000,000",
    invested: "¥1,800,000",
    gain: "+¥200,000",
    gainPercent: "11.1%",
    category: "中型株式",
    monthlyReturn: 1.8,
    benchmark: "JPX 400",
  },
  {
    name: "みずほ投信 マネーリザーブ",
    current: "¥1,750,000",
    invested: "¥1,700,000",
    gain: "+¥50,000",
    gainPercent: "2.9%",
    category: "マネーマーケット",
    monthlyReturn: 0.6,
    benchmark: "オーバーナイト指数",
  },
]

const performanceData = [
  { month: "6月", sbi: 85, hdfc: 92, aditya: 78 },
  { month: "7月", sbi: 88, hdfc: 95, aditya: 79 },
  { month: "8月", sbi: 91, hdfc: 98, aditya: 80 },
  { month: "9月", sbi: 94, hdfc: 102, aditya: 81 },
  { month: "10月", sbi: 98, hdfc: 105, aditya: 82 },
  { month: "11月", sbi: 102, hdfc: 110, aditya: 83 },
]

export default function InvestmentsView({ onFundClick }: InvestmentsViewProps) {
  const [showInvestPopup, setShowInvestPopup] = useState(false)
  const [selectedFund, setSelectedFund] = useState("")

  const handleInvestClick = (fundName: string) => {
    setSelectedFund(fundName)
    setShowInvestPopup(true)
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="p-4 pt-2">
          <h1 className="text-2xl font-bold text-foreground">マイポートフォリオ</h1>
          <p className="text-xs text-muted-foreground mt-1">3件のアクティブな投資 • ¥525万</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Performance Comparison Chart */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">ファンドパフォーマンス比較</h3>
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
              <Legend />
              <Line type="monotone" dataKey="sbi" stroke="var(--color-accent)" strokeWidth={2} name="日興ブルーチップ" />
              <Line type="monotone" dataKey="hdfc" stroke="var(--color-primary)" strokeWidth={2} name="中型株式" />
              <Line
                type="monotone"
                dataKey="aditya"
                stroke="var(--color-muted-foreground)"
                strokeWidth={2}
                name="みずほ投信"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Fund Cards with Enhanced Details */}
        <div className="space-y-3">
          {funds.map((fund) => (
            <button
              key={fund.name}
              onClick={() => handleInvestClick(fund.name)}
              className="w-full bg-card border border-border rounded-2xl p-4 hover:shadow-md hover:border-primary transition-all text-left"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-foreground">{fund.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{fund.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{fund.current}</p>
                  <p className="text-xs text-accent font-medium mt-1">{fund.gainPercent}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                <div>
                  <p className="text-muted-foreground mb-1">投資済み</p>
                  <p className="font-semibold text-foreground">{fund.invested}</p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">絶対利益</p>
                  <p className="font-semibold text-accent">{fund.gain}</p>
                </div>
              </div>

              <div className="border-t border-border pt-2 flex justify-between items-center text-xs">
                <span className="text-muted-foreground">月間リターン: {fund.monthlyReturn}%</span>
                <span className="text-muted-foreground">ベンチマーク: {fund.benchmark}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Add New Investment */}
        <button
          onClick={() => {
            setSelectedFund("")
            setShowInvestPopup(true)
          }}
          className="w-full border-2 border-accent text-accent font-semibold py-3 rounded-xl hover:bg-accent hover:text-accent-foreground transition-colors mt-4"
        >
          他のファンドを探索
        </button>
      </div>

      <InvestmentPopup
        isOpen={showInvestPopup}
        onClose={() => setShowInvestPopup(false)}
        title={selectedFund ? "投資する" : "新規投資"}
        productName={selectedFund}
        productType="fund"
      />
    </div>
  )
}
