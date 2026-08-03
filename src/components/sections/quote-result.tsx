"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { CheckCircle2, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { calculateQuote, formatQuoteSummary, type QuoteInput } from "@/lib/pricing"

const KAKAO_CHANNEL_URL = "https://pf.kakao.com/_XXXXXXX/chat" // ⚠ 채널 개설 후 실제 링크로 교체

const COPY_LABEL_DEFAULT = "견적 요약 복사하기"
const COPY_LABEL_SUCCESS = "복사됨!"

function fallbackCopyToClipboard(text: string): boolean {
  try {
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()
    const succeeded = document.execCommand("copy")
    document.body.removeChild(textarea)
    return succeeded
  } catch {
    return false
  }
}

export function QuoteResult({ answers }: { answers: QuoteInput }) {
  // "복사됨!" 상태는 별도 setState로 관리하지 않고, 마지막으로 복사에 성공한 텍스트를
  // 현재 요약과 비교해 파생시킨다 — 견적 내용이 바뀌면 비교가 어긋나 라벨이 자동으로
  // 원복되므로, 스테일 타이머가 엉뚱한 순간에 라벨을 되돌릴 일이 없다.
  const [copiedText, setCopiedText] = useState<string | null>(null)
  const [copyFailed, setCopyFailed] = useState(false)
  const copyResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hasSentNotificationRef = useRef(false)

  const result = useMemo(() => calculateQuote(answers), [answers])
  const summaryText = useMemo(() => formatQuoteSummary(answers, result), [answers, result])
  const copyLabel = copiedText === summaryText ? COPY_LABEL_SUCCESS : COPY_LABEL_DEFAULT

  // 언마운트 시 대기 중인 리셋 타이머를 정리해 unmount 이후 setState가 발생하지 않도록 한다.
  useEffect(() => {
    return () => {
      if (copyResetTimeoutRef.current !== null) {
        clearTimeout(copyResetTimeoutRef.current)
        copyResetTimeoutRef.current = null
      }
    }
  }, [])

  // 고객이 "카카오톡으로 상담하기" 버튼을 누르지 않고 이탈해도 리드를 놓치지 않도록,
  // 결과 화면이 뜨는 즉시 사장님 카톡으로 견적+연락처를 백그라운드로 전송한다.
  // 고객 화면에는 성공/실패 여부를 노출하지 않는다 (fire-and-forget).
  useEffect(() => {
    if (hasSentNotificationRef.current) return
    hasSentNotificationRef.current = true
    fetch("/api/notify-quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answers),
    }).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleCopy() {
    try {
      if (!navigator.clipboard) throw new Error("clipboard unavailable")
      await navigator.clipboard.writeText(summaryText)
      setCopyFailed(false)
      setCopiedText(summaryText)
    } catch {
      const succeeded = fallbackCopyToClipboard(summaryText)
      if (succeeded) {
        setCopyFailed(false)
        setCopiedText(summaryText)
      } else {
        setCopyFailed(true)
        return
      }
    }
    if (copyResetTimeoutRef.current !== null) clearTimeout(copyResetTimeoutRef.current)
    copyResetTimeoutRef.current = setTimeout(() => {
      setCopiedText(null)
      copyResetTimeoutRef.current = null
    }, 2000)
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center px-6 py-10">
      <div className="w-full max-w-sm rounded-xl bg-card p-8 text-center shadow-[var(--shadow-elevated)]">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 className="size-6 text-success" strokeWidth={2} />
        </div>
        <h1 className="text-[18px] font-bold text-text-primary">예상 견적을 확인해 주세요</h1>
        <p className="mt-2 text-[14px] leading-normal text-text-secondary">
          {answers.name ? `${answers.name}님, ` : ""}
          {answers.service} 문의 감사합니다. 방금 사장님께 견적 내용이 바로 전달됐어요. 빠른
          확인을 위해 카카오톡으로 편하게 말 걸어주시면 좋아요.
        </p>

        <div className="mt-6 space-y-2 text-left">
          {result.lines.map((line) => (
            <div key={line.label} className="flex items-center justify-between text-[14px]">
              <span className="text-text-secondary">{line.label}</span>
              <span className="font-medium text-text-primary">
                {line.amount.toLocaleString("ko-KR")}원
              </span>
            </div>
          ))}
          <div className="my-2 h-px bg-border" />
          <div className="flex items-center justify-between text-[16px] font-bold text-text-primary">
            <span>합계</span>
            <span className="text-brand">{result.total.toLocaleString("ko-KR")}원</span>
          </div>
        </div>

        <p className="mt-4 text-[12px] leading-relaxed text-text-tertiary">
          대표가 직접 방문해 진행하며, 평형·현장 상태에 따라 소요시간은 상담 시 안내드려요.
          <br />
          더 정확한 확인을 위해 카카오톡 상담 시 현장 사진을 함께 보내주시면 좋아요.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <Button size="lg" onClick={handleCopy}>
            {copyLabel}
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-[#FEE500] text-[#191919] active:bg-[#F5DC00] dark:bg-[#FEE500] dark:text-[#191919] dark:active:bg-[#F5DC00]"
          >
            <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              카카오톡으로 상담하기
            </a>
          </Button>
        </div>

        {copyFailed && (
          <div className="mt-3 space-y-1.5 text-left">
            <p className="text-[12px] text-destructive">
              클립보드 복사에 실패했어요. 아래 내용을 직접 복사해주세요.
            </p>
            <textarea
              readOnly
              value={summaryText}
              rows={6}
              className="w-full rounded-lg border border-border bg-input-background p-2 text-[12px] text-text-secondary"
            />
          </div>
        )}

        <Link
          href="/"
          className="mt-6 inline-block text-[13px] font-medium text-text-tertiary underline underline-offset-2"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  )
}
