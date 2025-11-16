"use client"

import { X } from 'lucide-react'
import { useState } from 'react'

interface InvestmentPopupProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  productName?: string
  productType?: 'fund' | 'fd' | 'stock' | 'sip' | 'default'
}

export default function InvestmentPopup({
  isOpen,
  onClose,
  title = "投資する",
  productName = "",
  productType = "default",
}: InvestmentPopupProps) {
  const [amount, setAmount] = useState("")
  const [frequency, setFrequency] = useState("onetime")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      onClose()
      setSubmitted(false)
      setAmount("")
      setFrequency("onetime")
    }, 2000)
  }

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-end">
        <div className="w-full bg-card rounded-t-3xl shadow-2xl max-h-96 flex flex-col animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-card rounded-t-3xl">
            <h2 className="text-xl font-bold text-foreground">{title}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Product Info */}
                {productName && (
                  <div className="bg-muted/30 rounded-xl p-3 mb-4">
                    <p className="text-xs text-muted-foreground">商品</p>
                    <p className="font-semibold text-foreground">{productName}</p>
                  </div>
                )}

                {/* Amount Input */}
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">
                    投資金額 (¥)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      ¥
                    </span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="金額を入力してください"
                      className="w-full pl-8 pr-4 py-3 bg-muted text-foreground placeholder-muted-foreground rounded-lg border border-border focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                      required
                    />
                  </div>
                  {amount && (
                    <p className="text-xs text-muted-foreground mt-2">
                      最小投資額: ¥1,000
                    </p>
                  )}
                </div>

                {/* Frequency Selection */}
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">
                    投資方法
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFrequency("onetime")}
                      className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                        frequency === "onetime"
                          ? "bg-primary text-primary-foreground border border-primary"
                          : "bg-muted text-foreground border border-border hover:border-primary"
                      }`}
                    >
                      一度のみ
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency("sip")}
                      className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                        frequency === "sip"
                          ? "bg-primary text-primary-foreground border border-primary"
                          : "bg-muted text-foreground border border-border hover:border-primary"
                      }`}
                    >
                      毎月SIP
                    </button>
                  </div>
                </div>

                {/* SIP Details */}
                {frequency === "sip" && (
                  <div className="bg-accent/10 border border-accent/30 rounded-lg p-3 space-y-2">
                    <p className="text-xs text-muted-foreground">
                      毎月の自動投資: <span className="font-bold text-accent">¥{amount || "0"}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      期間: 30年
                    </p>
                    <p className="text-xs text-muted-foreground">
                      総投資額: <span className="font-bold text-foreground">¥{amount ? (parseInt(amount) * 360).toLocaleString("ja-JP") : "0"}</span>
                    </p>
                  </div>
                )}

                {/* Terms & Conditions */}
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    required
                    className="mt-1 w-4 h-4 rounded border-border"
                  />
                  <label htmlFor="terms" className="text-xs text-muted-foreground">
                    利用規約と個人情報保護方針に同意します
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!amount}
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground font-bold py-4 rounded-lg transition-opacity mt-6"
                >
                  投資を確認
                </button>
              </form>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 space-y-4">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-8 h-8 bg-accent rounded-full" />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-foreground mb-1">投資が完了しました！</h3>
                  <p className="text-sm text-muted-foreground">
                    確認メールが送信されました
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
