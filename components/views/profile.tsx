"use client"

import { LogOut, Award, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const performanceData = [
  { category: "リターン", portfolio: 19.4, benchmark: 15.2 },
  { category: "安定性", portfolio: 8.2, benchmark: 7.1 },
  { category: "リスク調整後", portfolio: 12.5, benchmark: 10.3 },
]

const settingsItems = [
  { label: "銀行情報と自動振替", icon: "🏦", description: "登録銀行口座を管理" },
  { label: "受取人情報", icon: "👤", description: "受取人情報を更新" },
  { label: "本人確認状態", subtitle: "確認済み", icon: "✓", description: "あなたのプロファイルは確認済みです" },
  { label: "通知設定", icon: "🔔", description: "アラートと更新を管理" },
  { label: "セキュリティ設定", icon: "🔒", description: "2FA、パスワードとログインセキュリティ" },
  { label: "ヘルプとサポート", icon: "❓", description: "よくある質問とカスタマーサポート" },
]

export default function ProfileView() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="p-4 pt-2">
          <h1 className="text-2xl font-bold text-foreground">アカウント</h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* User Info Card */}
        <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-foreground mb-1">田中太郎</h3>
              <p className="text-sm text-muted-foreground">tanaka.taro@email.com</p>
              <div className="mt-3 text-xs text-muted-foreground space-y-1">
                <p>2022年から会員 • アカウントID: #INV001234</p>
                <p className="flex items-center gap-1 text-accent mt-2">
                  <Award className="w-4 h-4" />
                  プレミアム会員・本人確認済み
                </p>
              </div>
            </div>
            <div className="text-3xl">👤</div>
          </div>
        </div>

        {/* Portfolio Performance vs Benchmark */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent" />
            パフォーマンス指標
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="category" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="portfolio" fill="var(--color-accent)" name="あなたのポートフォリオ" />
              <Bar dataKey="benchmark" fill="var(--color-muted-foreground)" name="ベンチマーク" />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-accent text-center mt-2">あなたのポートフォリオはベンチマークを3.2%上回っています</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-1">投資元本</p>
            <p className="text-lg font-bold text-foreground">¥439万8,000</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-3">
            <p className="text-xs text-muted-foreground mb-1">累計利益</p>
            <p className="text-lg font-bold text-accent">¥85万2,000</p>
          </div>
        </div>

        {/* Settings List */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 text-sm">アカウント設定</h3>
          <div className="space-y-2">
            {settingsItems.map((item) => (
              <button
                key={item.label}
                className="w-full bg-card border border-border rounded-xl p-4 hover:border-primary hover:bg-primary/5 transition-all text-left"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                    {item.subtitle && <p className="text-xs text-accent font-semibold mt-1">{item.subtitle}</p>}
                  </div>
                  <span className="text-lg">{item.icon}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Logout Button */}
        <button className="w-full bg-destructive/10 border border-destructive/30 text-destructive hover:bg-destructive/20 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
          <LogOut className="w-5 h-5" />
          ログアウト
        </button>
      </div>
    </div>
  )
}
