"use client"

import { Target, TrendingUp, Zap } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const goals = [
  {
    title: "退職資金",
    target: "¥5,000万",
    invested: "¥150万",
    progress: 3,
    yearsLeft: 25,
    monthlyRequired: 85000,
    expectedReturn: 12,
  },
  {
    title: "住宅ローン頭金",
    target: "¥500万",
    invested: "¥100万",
    progress: 20,
    yearsLeft: 3,
    monthlyRequired: 110000,
    expectedReturn: 8,
  },
]

const projectionData = [
  { year: 0, current: 1000000, projected: 1000000 },
  { year: 1, current: 1100000, projected: 1150000 },
  { year: 2, current: 1200000, projected: 1320000 },
  { year: 3, current: 1300000, projected: 1520000 },
  { year: 4, current: 1400000, projected: 1750000 },
  { year: 5, current: 1500000, projected: 2010000 },
]

const goalRecommendations = [
  {
    title: "住宅ローン頭金積立の増額",
    description: "3年目の目標達成には、月々の投資を¥110万に増やしてください",
    impact: "順調",
    priority: "高",
  },
  {
    title: "退職資金への自動投資",
    description: "インフレ調整のため、年5%の自動増加SIPを設定してください",
    impact: "スマート",
    priority: "中",
  },
  {
    title: "節税投資の機会",
    description: "今年のNISA枠をまだご利用になっていません",
    impact: "節税可能: ¥15万",
    priority: "中",
  },
]

export default function GoalsView() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="p-4 pt-2">
          <h1 className="text-2xl font-bold text-foreground">金融目標</h1>
          <p className="text-xs text-muted-foreground mt-1">長期計画を追跡</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Goal Projection Chart */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <h3 className="font-semibold text-foreground mb-4">5年プロジェクション（住宅ローン）</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={projectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis
                dataKey="year"
                label={{ value: "年", position: "insideBottomRight", offset: -5 }}
                stroke="var(--color-muted-foreground)"
              />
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
                dataKey="current"
                stroke="var(--color-primary)"
                strokeWidth={2}
                name="現在の道"
              />
              <Line
                type="monotone"
                dataKey="projected"
                stroke="var(--color-accent)"
                strokeWidth={2}
                name="積立増加時"
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Goals Cards */}
        {goals.map((goal) => (
          <div key={goal.title} className="bg-card border border-border rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-foreground text-lg flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  {goal.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">{goal.yearsLeft}年残っています</p>
              </div>
              <span className="text-sm font-bold text-accent">{goal.progress}%</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">目標額</p>
                <p className="font-semibold text-foreground">{goal.target}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">投資済み</p>
                <p className="font-semibold text-accent">{goal.invested}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">月々必要額</p>
                <p className="font-semibold text-foreground">¥{goal.monthlyRequired.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">期待リターン</p>
                <p className="font-semibold text-accent">{goal.expectedReturn}% 年利</p>
              </div>
            </div>

            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent"
                style={{ width: `${goal.progress}%` }}
              ></div>
            </div>
          </div>
        ))}

        {/* AI Recommendations */}
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground px-1 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            スマート提案
          </h3>
          {goalRecommendations.map((rec, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-3 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-medium text-sm text-foreground">{rec.title}</h4>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${rec.priority === "高" ? "bg-destructive/20 text-destructive" : "bg-accent/20 text-accent"}`}
                >
                  {rec.priority}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{rec.description}</p>
              <p className="text-xs font-semibold text-accent">{rec.impact}</p>
            </div>
          ))}
        </div>

        {/* SIP Status */}
        <div className="bg-card border border-accent/30 rounded-2xl p-4">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent" />
            アクティブな積立
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">アクティブな積立数</span>
              <span className="font-semibold text-foreground">4件</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">次回引落日</span>
              <span className="font-semibold text-foreground">2025年12月15日</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">月々の積立合計</span>
              <span className="font-semibold text-accent">¥25,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">年間投資予定額</span>
              <span className="font-semibold text-foreground">¥300,000</span>
            </div>
          </div>
        </div>

        {/* Set New Goal Button */}
        <button className="w-full border-2 border-primary text-primary font-semibold py-3 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
          新しい目標を設定
        </button>
      </div>
    </div>
  )
}
