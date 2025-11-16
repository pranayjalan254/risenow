"use client"

import { ArrowLeft, Plus } from 'lucide-react'
import { useState } from "react"
import InvestmentPopup from "@/components/investment-popup"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

interface FixedDepositsViewProps {
  onBack: () => void
}

const fdOptions = [
  {
    bank: "三井住友銀行",
    rate: "2.50%",
    minAmount: "¥1,000",
    tenure: "1～5年",
    safety: "最高",
    amount: "¥500,000",
  },
  {
    bank: "三菱UFJ銀行",
    rate: "2.35%",
    minAmount: "¥1,000",
    tenure: "1～5年",
    safety: "最高",
    amount: "¥300,000",
  },
  {
    bank: "みずほ銀行",
    rate: "2.25%",
    minAmount: "¥1,000",
    tenure: "1～5年",
    safety: "最高",
    amount: "¥200,000",
  },
]

const fdReturnData = [
  { month: "0ヶ月", amount: 500000 },
  { month: "6ヶ月", amount: 506250 },
  { month: "1年", amount: 512500 },
  { month: "2年", amount: 525000 },
  { month: "3年", amount: 537500 },
  { month: "5年", amount: 562500 },
]

const comparisonData = [
  { product: "普通預金", rate: 0.5 },
  { product: "定期預金", rate: 2.5 },
  { product: "スイープ定期", rate: 2.2 },
  { product: "債券ファンド", rate: 1.8 },
]

export default function FixedDepositsView({ onBack }: FixedDepositsViewProps) {
  const [showInvestPopup, setShowInvestPopup] = useState(false)
  const [selectedBank, setSelectedBank] = useState("")

  const handleInvestClick = (bankName: string) => {
    setSelectedBank(bankName)
    setShowInvestPopup(true)
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="flex items-center gap-4 p-4 pt-2">
          <button onClick={onBack} className="p-2 hover:bg-muted rounded-full">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">定期預金</h1>
            <p className="text-xs text-muted-foreground mt-1">安全で高利回り</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-1">総定期預金額</p>
            <p className="text-2xl font-bold text-foreground">¥100万</p>
            <p className="text-xs text-accent mt-1">3件の定期預金</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-1">平均利率</p>
            <p className="text-2xl font-bold text-accent">2.37%</p>
            <p className="text-xs text-muted-foreground mt-1">普通預金の1.8% より良好</p>
          </div>
        </div>

        {/* Return Projection Chart */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">定期預金成長予測（¥50万 @ 2.5%）</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={fdReturnData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="amount" stroke="var(--color-accent)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-center text-muted-foreground mt-2">満期時: ¥562,500</p>
        </div>

        {/* Product Comparison */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">利率比較</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="product" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="rate" fill="var(--color-accent)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* FD Options */}
        <h3 className="font-semibold text-foreground px-1">利用可能な定期預金</h3>
        <div className="space-y-3">
          {fdOptions.map((fd) => (
            <div
              key={fd.bank}
              className="bg-card border border-border rounded-2xl p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-foreground">{fd.bank}</h4>
                  <p className="text-xs text-muted-foreground mt-1">安全性: {fd.safety}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-accent">{fd.rate}</p>
                  <p className="text-xs text-muted-foreground">金利</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                <div className="bg-muted/30 rounded p-2">
                  <p className="text-muted-foreground">最小額</p>
                  <p className="font-semibold text-foreground">{fd.minAmount}</p>
                </div>
                <div className="bg-muted/30 rounded p-2">
                  <p className="text-muted-foreground">期間</p>
                  <p className="font-semibold text-foreground">{fd.tenure}</p>
                </div>
              </div>

              <button
                onClick={() => handleInvestClick(fd.bank)}
                className="w-full bg-accent hover:opacity-90 text-accent-foreground font-semibold py-2 rounded-lg transition-opacity text-sm"
              >
                定期預金を開設 - {fd.amount}
              </button>
            </div>
          ))}
        </div>

        {/* Create New FD Button */}
        <button
          onClick={() => {
            setSelectedBank("")
            setShowInvestPopup(true)
          }}
          className="w-full bg-primary hover:opacity-90 text-primary-foreground font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          新しい定期預金を作成
        </button>
      </div>

      <InvestmentPopup
        isOpen={showInvestPopup}
        onClose={() => setShowInvestPopup(false)}
        title={selectedBank ? `${selectedBank}に投資` : "新規定期預金"}
        productName={selectedBank}
        productType="fd"
      />
    </div>
  )
}
