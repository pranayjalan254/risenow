"use client"

import { ArrowLeft, Plus } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"

interface ExpenseTrackerViewProps {
  onBack: () => void
}

const expenses = [
  { category: "光熱費・通信費", amount: 12500, icon: "⚡", color: "var(--color-accent)", percentage: 25 },
  { category: "食料品", amount: 8500, icon: "🛒", color: "var(--color-primary)", percentage: 17 },
  { category: "交通費", amount: 6200, icon: "🚗", color: "var(--color-muted-foreground)", percentage: 12 },
  { category: "娯楽・趣味", amount: 5800, icon: "🎬", color: "var(--color-accent)", percentage: 12 },
  { category: "外食", amount: 9200, icon: "🍽️", color: "#f59e0b", percentage: 18 },
  { category: "その他", amount: 7800, icon: "📦", color: "#8b5cf6", percentage: 16 },
]

const monthlyExpenseData = [
  { month: "6月", amount: 450000 },
  { month: "7月", amount: 480000 },
  { month: "8月", amount: 420000 },
  { month: "9月", amount: 510000 },
  { month: "10月", amount: 500000 },
  { month: "11月", amount: 500000 },
]

const budgetItems = [
  { category: "食料品", spent: 8500, budget: 100000, status: "順調" },
  { category: "光熱費・通信費", spent: 12500, budget: 120000, status: "超過" },
  { category: "交通費", spent: 6200, budget: 80000, status: "順調" },
  { category: "娯楽・趣味", spent: 5800, budget: 60000, status: "順調" },
]

export default function ExpenseTrackerView({ onBack }: ExpenseTrackerViewProps) {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  const pieData = expenses.map((exp) => ({ name: exp.category, value: exp.percentage }))

  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="flex items-center gap-4 p-4 pt-2">
          <button onClick={onBack} className="p-2 hover:bg-muted rounded-full">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">支出管理</h1>
            <p className="text-xs text-muted-foreground mt-1">月間支出を管理</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Summary Cards */}
        <div className="space-y-3">
          <div className="bg-gradient-to-br from-destructive/20 to-destructive/10 border border-destructive/20 rounded-2xl p-4">
            <p className="text-sm text-destructive opacity-80">11月の支出</p>
            <h2 className="text-3xl font-bold text-destructive mt-2">¥{totalExpenses.toLocaleString()}</h2>
            <p className="text-xs text-destructive/70 mt-2">前月¥48万より +4%</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card border border-border rounded-xl p-3">
              <p className="text-xs text-muted-foreground">日平均支出</p>
              <p className="text-xl font-bold text-foreground mt-1">
                ¥{Math.round(totalExpenses / 30).toLocaleString()}
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-3">
              <p className="text-xs text-muted-foreground">貯蓄目標</p>
              <p className="text-xl font-bold text-accent mt-1">¥250,000</p>
            </div>
          </div>
        </div>

        {/* Expense Breakdown Pie Chart */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">支出内訳</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={2} dataKey="value">
                {expenses.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Trend */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">6ヶ月トレンド</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyExpenseData}>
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
              <Bar dataKey="amount" fill="var(--color-destructive)" opacity={0.7} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Expense Categories */}
        <h3 className="font-semibold text-foreground px-1">カテゴリー別</h3>
        <div className="space-y-2">
          {expenses.map((exp) => (
            <div
              key={exp.category}
              className="bg-card border border-border rounded-xl p-3 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{exp.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{exp.category}</p>
                    <p className="text-xs text-muted-foreground">全体の{exp.percentage}%</p>
                  </div>
                </div>
                <p className="font-bold text-foreground">¥{exp.amount.toLocaleString()}</p>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full transition-all"
                  style={{ width: `${exp.percentage}%`, backgroundColor: exp.color }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Budget vs Actual */}
        <h3 className="font-semibold text-foreground px-1">予算パフォーマンス</h3>
        <div className="space-y-2">
          {budgetItems.map((item) => {
            const usage = (item.spent / item.budget) * 100
            const isOverBudget = usage > 100
            return (
              <div key={item.category} className="bg-card border border-border rounded-xl p-3">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-medium text-foreground text-sm">{item.category}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      isOverBudget ? "bg-destructive/20 text-destructive" : "bg-accent/20 text-accent"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden mb-1">
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${Math.min(usage, 100)}%`,
                      backgroundColor: isOverBudget ? "var(--color-destructive)" : "var(--color-accent)",
                    }}
                  ></div>
                </div>
                <p className="text-xs text-muted-foreground">
                  ¥{item.spent.toLocaleString()} / ¥{item.budget.toLocaleString()}
                </p>
              </div>
            )
          })}
        </div>

        {/* Add Expense Button */}
        <button className="w-full bg-primary hover:opacity-90 text-primary-foreground font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-opacity">
          <Plus className="w-5 h-5" />
          支出を記録
        </button>
      </div>
    </div>
  )
}
