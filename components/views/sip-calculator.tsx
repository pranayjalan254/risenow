"use client"

import { ArrowLeft, Calculator } from 'lucide-react'
import { useState } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface SIPCalculatorViewProps {
  onBack: () => void
}

export default function SIPCalculatorView({ onBack }: SIPCalculatorViewProps) {
  const [monthlyAmount, setMonthlyAmount] = useState(25000)
  const [annualReturn, setAnnualReturn] = useState(12)
  const [years, setYears] = useState(5)

  // Calculate SIP maturity value
  const monthlyRate = annualReturn / 12 / 100
  const months = years * 12
  let maturityValue = 0
  let totalInvested = 0

  for (let i = 1; i <= months; i++) {
    totalInvested = monthlyAmount * i
    maturityValue = monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate))
  }

  const gains = Math.round(maturityValue - totalInvested)

  // Generate chart data
  const chartData = []
  for (let i = 0; i <= years; i++) {
    const monthsElapsed = i * 12
    let value = 0
    const invested = monthlyAmount * monthsElapsed
    if (monthsElapsed > 0) {
      value = monthlyAmount * (((Math.pow(1 + monthlyRate, monthsElapsed) - 1) / monthlyRate) * (1 + monthlyRate))
    }
    chartData.push({
      year: i,
      invested: invested,
      maturity: Math.round(value),
    })
  }

  const scenarios = [
    {
      years: 3,
      label: "3年",
      maturity: monthlyAmount * (((Math.pow(1 + monthlyRate, 36) - 1) / monthlyRate) * (1 + monthlyRate)),
    },
    {
      years: 5,
      label: "5年",
      maturity: monthlyAmount * (((Math.pow(1 + monthlyRate, 60) - 1) / monthlyRate) * (1 + monthlyRate)),
    },
    {
      years: 10,
      label: "10年",
      maturity: monthlyAmount * (((Math.pow(1 + monthlyRate, 120) - 1) / monthlyRate) * (1 + monthlyRate)),
    },
  ]

  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="flex items-center gap-4 p-4 pt-2">
          <button onClick={onBack} className="p-2 hover:bg-muted rounded-full">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">積立計算機</h1>
            <p className="text-xs text-muted-foreground mt-1">計画的な投資をシミュレーション</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Results Card */}
        <div className="bg-gradient-to-br from-accent to-accent/60 rounded-2xl p-6 text-accent-foreground">
          <p className="text-sm opacity-90">期待される満期値</p>
          <h2 className="text-3xl font-bold mt-2">¥{Math.round(maturityValue).toLocaleString()}</h2>
          <div className="grid grid-cols-3 gap-2 mt-4 text-sm">
            <div>
              <p className="opacity-75">投資元本</p>
              <p className="font-semibold">¥{Math.round(totalInvested).toLocaleString()}</p>
            </div>
            <div>
              <p className="opacity-75">期待利益</p>
              <p className="font-semibold">¥{gains.toLocaleString()}</p>
            </div>
            <div>
              <p className="opacity-75">利益率</p>
              <p className="font-semibold">{((gains / totalInvested) * 100).toFixed(1)}%</p>
            </div>
          </div>
        </div>

        {/* Input Controls */}
        <div className="bg-card border border-border rounded-2xl p-4 space-y-4">
          <h3 className="font-semibold text-foreground">パラメータを調整</h3>

          {/* Monthly Amount */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-foreground">月々の積立額</label>
              <span className="text-sm font-bold text-accent">¥{monthlyAmount.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="100000"
              step="5000"
              value={monthlyAmount}
              onChange={(e) => setMonthlyAmount(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>¥5,000</span>
              <span>¥100,000</span>
            </div>
          </div>

          {/* Annual Return Rate */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-foreground">期待年利回り</label>
              <span className="text-sm font-bold text-accent">{annualReturn}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="20"
              step="1"
              value={annualReturn}
              onChange={(e) => setAnnualReturn(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>5%</span>
              <span>20%</span>
            </div>
          </div>

          {/* Investment Period */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-foreground">投資期間</label>
              <span className="text-sm font-bold text-accent">{years}年</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>1年</span>
              <span>20年</span>
            </div>
          </div>
        </div>

        {/* Growth Chart */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">積立成長予測</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="year" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="invested"
                stroke="var(--color-primary)"
                strokeWidth={2}
                name="投資元本"
              />
              <Line
                type="monotone"
                dataKey="maturity"
                stroke="var(--color-accent)"
                strokeWidth={2}
                name="満期値"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Scenarios */}
        <h3 className="font-semibold text-foreground px-1">
          クイックシナリオ（¥{monthlyAmount.toLocaleString()}/月 @ {annualReturn}%）
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {scenarios.map((scenario) => (
            <button
              key={scenario.label}
              onClick={() => setYears(scenario.years)}
              className={`p-4 rounded-xl border-2 transition-all text-center ${
                years === scenario.years ? "border-accent bg-accent/10" : "border-border hover:border-primary"
              }`}
            >
              <p className="text-xs text-muted-foreground mb-1">{scenario.label}</p>
              <p className="font-bold text-foreground">
                ¥{(Math.round(scenario.maturity / 100000) * 100000) / 100000}
              </p>
              <p className="text-xs text-accent mt-1">
                +¥{Math.round((scenario.maturity - monthlyAmount * scenario.years * 12) / 100000 * 10) / 10}万 利益
              </p>
            </button>
          ))}
        </div>

        {/* Start SIP Button */}
        <button className="w-full bg-accent hover:opacity-90 text-accent-foreground font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-opacity">
          <Calculator className="w-5 h-5" />
          このプランで積立を開始
        </button>
      </div>
    </div>
  )
}
