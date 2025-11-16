"use client"

import { ArrowLeft, AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react'
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts"

interface PortfolioHealthViewProps {
  onBack: () => void
}

const healthMetrics = [
  { category: "多様性", value: 85, status: "良好" },
  { category: "リスク バランス", value: 72, status: "良好" },
  { category: "成長ポテンシャル", value: 78, status: "良好" },
  { category: "流動性", value: 65, status: "良好" },
  { category: "税効率", value: 81, status: "良好" },
  { category: "パフォーマンス", value: 88, status: "優秀" },
]

const riskAssessment = [
  {
    title: "株式集中リスク",
    severity: "中程度",
    description: "株式ファンドの75%への投資は保守的な投資家にとってリスクがあります",
    action: "株式を65%、債券を25%、現金を10%にリバランスしてください",
    icon: AlertTriangle,
  },
  {
    title: "セクター集中リスク",
    severity: "中程度",
    description: "テクノロジーセクターへの30%の露出を分散させる必要があります",
    action: "銀行、医療、またはエネルギーセクターのファンドを追加してください",
    icon: AlertCircle,
  },
  {
    title: "債券ファンドのアンダーパフォーマンス",
    severity: "低",
    description: "流動性ファンドのリターンがベンチマークより0.5%低くなっています",
    action: "より高いパフォーマンスの流動性ファンドへの切り替えを検討してください",
    icon: AlertCircle,
  },
]

const healthChecks = [
  { check: "緊急資金（3～6ヶ月分）", status: "良好", value: "¥1,200,000" },
  { check: "保険カバレッジ", status: "良好", value: "¥15,000,000" },
  { check: "債務対収入比", status: "良好", value: "12%（健全）" },
  { check: "目標追跡", status: "良好", value: "3つの目標のうち2つで目標達成中" },
  { check: "ポートフォリオ リバランシング", status: "必要", value: "最後のリバランス：6ヶ月前" },
  { check: "経費率", status: "良好", value: "0.65%（1%以下）" },
]

export default function PortfolioHealthView({ onBack }: PortfolioHealthViewProps) {
  const overallScore = Math.round(healthMetrics.reduce((sum, m) => sum + m.value, 0) / healthMetrics.length)

  return (
    <div className="w-full">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card shadow-sm border-b border-border">
        <div className="flex items-center gap-4 p-4 pt-2">
          <button onClick={onBack} className="p-2 hover:bg-muted rounded-full">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">ポートフォリオ ヘルスチェック</h1>
            <p className="text-xs text-muted-foreground mt-1">包括的なポートフォリオ分析</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Overall Health Score */}
        <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-6 text-primary-foreground">
          <p className="text-sm opacity-90">ポートフォリオ ヘルススコア</p>
          <div className="flex items-center justify-between mt-3">
            <div>
              <h2 className="text-5xl font-bold">{overallScore}</h2>
              <p className="text-sm opacity-90 mt-1">/100 - 良好</p>
            </div>
            <div className="text-5xl opacity-75">{overallScore >= 80 ? "✓" : "⚠"}</div>
          </div>
          <p className="text-xs opacity-75 mt-4">6つの主要指標分析に基づいています</p>
        </div>

        {/* Health Metrics Radar */}
        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">ポートフォリオ指標</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={healthMetrics}>
              <PolarGrid stroke="var(--color-border)" />
              <PolarAngleAxis dataKey="category" stroke="var(--color-muted-foreground)" fontSize={12} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="var(--color-muted-foreground)" />
              <Radar
                name="スコア"
                dataKey="value"
                stroke="var(--color-accent)"
                fill="var(--color-accent)"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Health Scores Detail */}
        <h3 className="font-semibold text-foreground px-1">指標の詳細</h3>
        <div className="space-y-2">
          {healthMetrics.map((metric) => (
            <div key={metric.category} className="bg-card border border-border rounded-xl p-3">
              <div className="flex justify-between items-center mb-2">
                <p className="font-medium text-foreground text-sm">{metric.category}</p>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    metric.status === "優秀"
                      ? "bg-accent/20 text-accent"
                      : metric.status === "良好"
                        ? "bg-primary/20 text-primary"
                        : "bg-muted/20 text-muted-foreground"
                  }`}
                >
                  {metric.status}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent to-primary"
                  style={{ width: `${metric.value}%` }}
                ></div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{metric.value}/100</p>
            </div>
          ))}
        </div>

        {/* Risk Assessment */}
        <h3 className="font-semibold text-foreground px-1">リスク評価</h3>
        <div className="space-y-3">
          {riskAssessment.map((risk, idx) => {
            const Icon = risk.icon
            return (
              <div key={idx} className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex gap-3 mb-2">
                  <Icon
                    className={`w-5 h-5 flex-shrink-0 ${
                      risk.severity === "高"
                        ? "text-destructive"
                        : risk.severity === "中程度"
                          ? "text-yellow-500"
                          : "text-blue-500"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-foreground text-sm">{risk.title}</h4>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-semibold ${
                          risk.severity === "高"
                            ? "bg-destructive/20 text-destructive"
                            : risk.severity === "中程度"
                              ? "bg-yellow-500/20 text-yellow-700"
                              : "bg-blue-500/20 text-blue-700"
                        }`}
                      >
                        {risk.severity}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{risk.description}</p>
                  </div>
                </div>
                <div className="bg-muted/30 rounded p-2 mt-2">
                  <p className="text-xs text-foreground">
                    <strong>推奨事項:</strong> {risk.action}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Health Checks */}
        <h3 className="font-semibold text-foreground px-1">ヘルスチェックリスト</h3>
        <div className="space-y-2">
          {healthChecks.map((check, idx) => {
            const isGood = check.status === "良好"
            return (
              <div key={idx} className="bg-card border border-border rounded-xl p-3">
                <div className="flex gap-3 items-start">
                  {isGood ? (
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">{check.check}</p>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-xs text-muted-foreground">{check.value}</p>
                      <span
                        className={`text-xs px-2 py-1 rounded font-semibold ${
                          check.status === "良好" ? "bg-accent/20 text-accent" : "bg-yellow-500/20 text-yellow-700"
                        }`}
                      >
                        {check.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-card border-2 border-primary text-primary hover:bg-primary/10 font-semibold py-2 rounded-xl transition-colors text-sm">
            ポートフォリオ リバランス
          </button>
          <button className="bg-accent hover:opacity-90 text-accent-foreground font-semibold py-2 rounded-xl transition-opacity text-sm">
            推奨事項を表示
          </button>
        </div>
      </div>
    </div>
  )
}
