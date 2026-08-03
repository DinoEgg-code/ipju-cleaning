"use client"

import { useMemo, useState } from "react"
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { cn } from "./utils"

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"]

function toISODate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function parseISODate(value: string): Date | null {
  if (!value) return null
  const [y, m, d] = value.split("-").map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

function formatDisplayDate(date: Date): string {
  return `${date.getMonth() + 1}월 ${date.getDate()}일 (${WEEKDAYS[date.getDay()]})`
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function DatePicker({
  value,
  onChange,
  placeholder = "날짜를 선택해주세요",
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  const selected = parseISODate(value)
  const [open, setOpen] = useState(false)
  const [viewMonth, setViewMonth] = useState(() => selected ?? new Date())

  const today = useMemo(() => startOfDay(new Date()), [])

  const weeks = useMemo(() => {
    const year = viewMonth.getFullYear()
    const month = viewMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const startOffset = firstDay.getDay()

    const cells: (Date | null)[] = []
    for (let i = 0; i < startOffset; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d))
    while (cells.length % 7 !== 0) cells.push(null)

    const rows: (Date | null)[][] = []
    for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7))
    return rows
  }, [viewMonth])

  function goMonth(delta: number) {
    setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() + delta, 1))
  }

  function selectDate(date: Date) {
    onChange(toISODate(date))
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "flex h-12 w-full items-center justify-between rounded-xl border border-border bg-input-background px-4 text-[14px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/20",
            selected ? "font-bold text-text-primary" : "text-text-tertiary",
          )}
        >
          {selected ? formatDisplayDate(selected) : placeholder}
          <CalendarIcon className="size-4 shrink-0 text-text-tertiary" strokeWidth={2} />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[300px] rounded-xl p-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label="이전 달"
            onClick={() => goMonth(-1)}
            className="flex size-8 items-center justify-center rounded-full active:bg-surface-subtle"
          >
            <ChevronLeft className="size-4 text-text-secondary" />
          </button>
          <p className="text-[14px] font-bold text-text-primary">
            {viewMonth.getFullYear()}년 {viewMonth.getMonth() + 1}월
          </p>
          <button
            type="button"
            aria-label="다음 달"
            onClick={() => goMonth(1)}
            className="flex size-8 items-center justify-center rounded-full active:bg-surface-subtle"
          >
            <ChevronRight className="size-4 text-text-secondary" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-7 text-center text-[12px] text-text-tertiary">
          {WEEKDAYS.map((w) => (
            <div key={w} className="py-1">
              {w}
            </div>
          ))}
        </div>

        <div className="mt-1 grid grid-cols-7 gap-y-1">
          {weeks.flatMap((week, wi) =>
            week.map((date, di) => {
              if (!date) return <div key={`${wi}-${di}`} />
              const disabled = date < today
              const selectedDay = selected !== null && isSameDay(date, selected)
              const isToday = isSameDay(date, today)
              return (
                <div key={`${wi}-${di}`} className="flex justify-center">
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => selectDate(date)}
                    className={cn(
                      "flex size-9 items-center justify-center rounded-full text-[13px] font-medium transition-colors",
                      disabled
                        ? "text-text-disabled"
                        : selectedDay
                          ? "bg-brand text-white"
                          : isToday
                            ? "border border-brand text-brand"
                            : "text-text-primary active:bg-surface-subtle",
                    )}
                  >
                    {date.getDate()}
                  </button>
                </div>
              )
            }),
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
