"use client"

import { Home, TrendingUp, Target, Sparkles, MoreHorizontal } from 'lucide-react'
import { useState } from "react"

interface BottomNavigationProps {
  currentView: string
  onViewChange: (view: string) => void
  onExtraViewClick?: (view: string) => void
}

export default function BottomNavigation({ currentView, onViewChange, onExtraViewClick }: BottomNavigationProps) {
  const [showMore, setShowMore] = useState(false)

  const navItems = [
    { id: "dashboard", label: "ホーム", icon: Home },
    { id: "investments", label: "投資", icon: TrendingUp },
    { id: "goals", label: "目標", icon: Target },
    { id: "et-genius", label: "Rise Genius", icon: Sparkles },
  ]

  const extraItems = [
    { id: "profile", label: "アカウント" },
    { id: "fixed-deposits", label: "定期預金" },
    { id: "tax-saving", label: "節税対策" },
    { id: "expense-tracker", label: "支出管理" },
    { id: "sip-calculator", label: "積立計算機" },
    { id: "portfolio-health", label: "ポートフォリオ診断" },
  ]

  return (
    <>
      {/* More Menu Drawer */}
      {showMore && <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowMore(false)} />}

      {showMore && (
        <div className="fixed bottom-20 right-4 bg-card border border-border rounded-2xl shadow-lg z-50 overflow-hidden max-h-96 overflow-y-auto">
          {extraItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onExtraViewClick?.(item.id)
                setShowMore(false)
              }}
              className={`w-full px-6 py-3 text-left text-sm font-medium border-b border-border last:border-b-0 transition-colors ${
                currentView === item.id ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Main Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border flex justify-around items-center h-20 z-40">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          )
        })}

        {/* More Button */}
        <button
          onClick={() => setShowMore(!showMore)}
          className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
            showMore ? "text-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <MoreHorizontal className="w-6 h-6" />
          <span className="text-xs mt-1">その他</span>
        </button>
      </nav>
    </>
  )
}
