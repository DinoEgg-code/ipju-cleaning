"use client"

import { useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/components/ui/utils"
import { DatePicker } from "@/components/ui/date-picker"
import { isNewBuildingStyle, ONE_ROOM_PYEONG_THRESHOLD } from "@/lib/pricing"
import {
  BALCONY_EXPANDED_OPTIONS,
  CONDITION_ISSUE_OPTIONS,
  NEW_BUILDING_ISSUE_OPTIONS,
  ONE_ROOM_TYPE_OPTIONS,
  REMOVAL_ITEM_OPTIONS,
  STEPS_HOME,
  type Step,
} from "@/lib/wizard-steps"
import { QuoteResult } from "./quote-result"

const SERVICE_OPTIONS = ["입주청소", "이사청소"]

const SERVICE_DESCRIPTIONS: Record<string, string> = {
  입주청소: "새로 지어진 집에 이사가요",
  이사청소: "이전 거주자가 살았던 곳으로 이사해요",
}

type Answers = {
  service: string
  pyeong: string
  oneRoomType: string
  schedule: string
  scheduleDate: string
  moveTiming: string
  bathroom: string
  balcony: string
  balconyExpanded: string
  space: string
  hasElevator: string
  floor: string
  buildingAge: string
  belongings: string
  conditionIssues: string[]
  removalItems: string[]
  exteriorWindow: string
  builtinCloset: string
  address: string
  name: string
  phone: string
}

const EMPTY_ANSWERS: Answers = {
  service: "",
  pyeong: "",
  oneRoomType: "",
  schedule: "",
  scheduleDate: "",
  moveTiming: "",
  bathroom: "",
  balcony: "",
  balconyExpanded: "",
  space: "",
  hasElevator: "",
  floor: "",
  buildingAge: "",
  belongings: "",
  conditionIssues: [],
  removalItems: [],
  exteriorWindow: "",
  builtinCloset: "",
  address: "",
  name: "",
  phone: "",
}

export function ApplyForm() {
  const searchParams = useSearchParams()
  const presetService = searchParams.get("service")

  const [answers, setAnswers] = useState<Answers>({
    ...EMPTY_ANSWERS,
    service: SERVICE_OPTIONS.includes(presetService ?? "") ? presetService! : "",
  })
  const [stepIndex, setStepIndex] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const activeSteps = STEPS_HOME

  // 방어적 clamp: stepIndex가 activeSteps 범위를 벗어나도 크래시하지 않는다.
  const step: Step = activeSteps[Math.min(stepIndex, activeSteps.length - 1)]
  const isLastStep = stepIndex === activeSteps.length - 1

  const isAnswered = useMemo(() => {
    if (step.type === "multi") {
      // 현장 상태는 선택 0개도 진행 가능하다.
      return true
    }
    if (step.type === "contact") {
      return answers.name.trim().length > 0 && answers.phone.trim().length > 0
    }
    if (step.type === "select" && step.key === "schedule" && answers.schedule === "특정 일자를 원해요") {
      return answers.scheduleDate.trim().length > 0
    }
    if (step.type === "select" && step.key === "balcony" && answers.balcony !== "발코니 없음" && answers.balcony !== "") {
      return answers.balconyExpanded.trim().length > 0
    }
    if (step.type === "select" && step.key === "hasElevator" && answers.hasElevator === "없음") {
      return Number(answers.floor) >= 1
    }
    if (step.type === "number") {
      // Step 유니온상 number 타입은 pyeong 하나뿐이다.
      const pyeong = Number(answers.pyeong)
      if (!(pyeong >= 1)) return false
      if (pyeong <= ONE_ROOM_PYEONG_THRESHOLD) return answers.oneRoomType.trim().length > 0
      return true
    }
    const value = answers[step.key]
    return typeof value === "string" && value.trim().length > 0
  }, [answers, step])

  function goNext() {
    if (isLastStep) {
      setSubmitted(true)
      return
    }
    setStepIndex((i) => i + 1)
  }

  function goBack() {
    setStepIndex((i) => Math.max(0, i - 1))
  }

  if (submitted) {
    return <QuoteResult answers={answers} />
  }

  const progressPercent = Math.round((stepIndex / activeSteps.length) * 100)

  // 현장상태(multi, key="conditionIssues") 스텝의 질문/옵션은 buildingAge에 따라 달라진다 —
  // 신축·리모델링 후는 분진제거/연무소독 옵션을, 구축은 기존 오염 관련 옵션을 보여준다.
  // 제거작업(multi, key="removalItems")은 buildingAge와 무관하게 항상 동일한 옵션을 쓴다.
  const isNewBuilding = isNewBuildingStyle(answers.buildingAge)
  const conditionOptions = isNewBuilding ? NEW_BUILDING_ISSUE_OPTIONS : CONDITION_ISSUE_OPTIONS
  const conditionQuestion = isNewBuilding
    ? "신축 현장 특성상 필요한 옵션을 선택해주세요 (선택하지 않아도 진행할 수 있어요)"
    : "현장 상태를 알려주세요 (선택하지 않아도 진행할 수 있어요)"
  const multiOptions =
    step.type === "multi" ? (step.key === "conditionIssues" ? conditionOptions : REMOVAL_ITEM_OPTIONS) : []
  const displayQuestion =
    step.type === "multi" ? (step.key === "conditionIssues" ? conditionQuestion : step.question) : step.question

  const pyeongNumber = Number(answers.pyeong)
  const showOneRoomType = pyeongNumber >= 1 && pyeongNumber <= ONE_ROOM_PYEONG_THRESHOLD

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="px-6 pt-6 pb-4">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            aria-label="이전 단계"
            onClick={stepIndex === 0 ? undefined : goBack}
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-card shadow-[var(--shadow-button)]"
          >
            <ArrowLeft className="size-4 text-text-secondary" strokeWidth={2} />
          </button>
          <p className="text-[16px] font-bold text-text-primary">
            {answers.service || "견적 신청"}
          </p>
          <p className="w-11 shrink-0 text-right text-[13px] font-bold text-brand">
            {progressPercent}%
          </p>
        </div>
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full rounded-full bg-brand transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      <div className="flex-1 space-y-3 px-6">
        {stepIndex === 0 && (
          <div className="rounded-xl bg-card p-5 shadow-[var(--shadow-card)]">
            <p className="text-[14px] leading-relaxed text-text-primary">
              몇 가지 질문에 답하시면
              <br />
              사장님이 직접 정확한 견적을 계산해요.
              <br />
              <span className="font-bold text-brand">숨은 추가금 없이</span> 상담 신청할 수 있어요.
            </p>
          </div>
        )}

        <div className="rounded-xl bg-card p-5 shadow-[var(--shadow-card)]">
          <h1 className="mb-4 text-[16px] font-bold leading-snug text-text-primary">
            {displayQuestion}
          </h1>

          {step.type === "select" && (
            <div className="space-y-2.5">
              {step.options.map((option) => {
                const selected = answers[step.key] === option
                const description =
                  step.key === "service" ? SERVICE_DESCRIPTIONS[option] : undefined
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      // 발코니를 "발코니 없음"으로 바꾸면 stale 확장 여부를, buildingAge를
                      // 바꾸면 더 이상 유효하지 않은 현장상태 선택을 함께 지운다 (가격
                      // 로직에도 동일 가드가 있지만, 답변 자체도 화면과 일치시켜 둔다).
                      if (step.key === "balcony") {
                        setAnswers((a) => ({
                          ...a,
                          balcony: option,
                          balconyExpanded: option === "발코니 없음" ? "" : a.balconyExpanded,
                        }))
                      } else if (step.key === "buildingAge") {
                        setAnswers((a) => {
                          const validOptions = isNewBuildingStyle(option)
                            ? NEW_BUILDING_ISSUE_OPTIONS
                            : CONDITION_ISSUE_OPTIONS
                          return {
                            ...a,
                            buildingAge: option,
                            conditionIssues: a.conditionIssues.filter((issue) =>
                              validOptions.includes(issue),
                            ),
                          }
                        })
                      } else {
                        setAnswers((a) => ({ ...a, [step.key]: option }))
                      }
                    }}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/20",
                      selected
                        ? "border-brand bg-brand/5"
                        : "border-border bg-card active:bg-surface-subtle",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                        selected ? "border-brand" : "border-border",
                      )}
                    >
                      {selected && <span className="size-2.5 rounded-full bg-brand" />}
                    </span>
                    <span className="flex flex-col">
                      <span
                        className={cn(
                          "text-[14px] font-bold",
                          selected ? "text-brand" : "text-text-primary",
                        )}
                      >
                        {option}
                      </span>
                      {description && (
                        <span
                          className={cn(
                            "text-[12px]",
                            selected ? "text-brand/70" : "text-text-tertiary",
                          )}
                        >
                          {description}
                        </span>
                      )}
                    </span>
                  </button>
                )
              })}

              {step.key === "schedule" && answers.schedule === "특정 일자를 원해요" && (
                <div className="space-y-2 pt-2">
                  <Label>희망 날짜</Label>
                  <DatePicker
                    value={answers.scheduleDate}
                    onChange={(value) => setAnswers((a) => ({ ...a, scheduleDate: value }))}
                  />
                </div>
              )}

              {step.key === "balcony" && answers.balcony !== "" && answers.balcony !== "발코니 없음" && (
                <div className="space-y-2.5 pt-2">
                  <Label>발코니 확장 여부</Label>
                  {BALCONY_EXPANDED_OPTIONS.map((option) => {
                    const selected = answers.balconyExpanded === option
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setAnswers((a) => ({ ...a, balconyExpanded: option }))}
                        className={cn(
                          "flex min-h-11 w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/20",
                          selected
                            ? "border-brand bg-brand/5"
                            : "border-border bg-card active:bg-surface-subtle",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                            selected ? "border-brand" : "border-border",
                          )}
                        >
                          {selected && <span className="size-2.5 rounded-full bg-brand" />}
                        </span>
                        <span
                          className={cn(
                            "text-[14px] font-bold",
                            selected ? "text-brand" : "text-text-primary",
                          )}
                        >
                          {option}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}

              {step.key === "hasElevator" && answers.hasElevator === "없음" && (
                <div className="space-y-2 pt-2">
                  <Label htmlFor="floor">몇 층인가요?</Label>
                  <div className="relative">
                    <Input
                      id="floor"
                      type="number"
                      inputMode="numeric"
                      placeholder="예: 5"
                      value={answers.floor}
                      onChange={(e) => setAnswers((a) => ({ ...a, floor: e.target.value }))}
                      className="pr-10 text-[16px]"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[14px] text-text-tertiary">
                      층
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {step.type === "multi" && (
            <div className="space-y-2.5">
              {multiOptions.map((option) => {
                const multiKey = step.key
                const checked = answers[multiKey].includes(option)
                return (
                  <Label
                    key={option}
                    htmlFor={`${multiKey}-${option}`}
                    className={cn(
                      "flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-[14px] font-bold",
                      checked
                        ? "border-brand bg-brand/5 text-brand"
                        : "border-border bg-card text-text-primary",
                    )}
                  >
                    <Checkbox
                      id={`${multiKey}-${option}`}
                      checked={checked}
                      onCheckedChange={(next) =>
                        setAnswers((a) => ({
                          ...a,
                          [multiKey]:
                            next === true
                              ? [...a[multiKey], option]
                              : a[multiKey].filter((o) => o !== option),
                        }))
                      }
                    />
                    {option}
                  </Label>
                )
              })}
            </div>
          )}

          {step.type === "number" && (
            <div className="space-y-2.5">
              <div className="relative">
                <Input
                  type="number"
                  inputMode="numeric"
                  placeholder="예: 34"
                  value={answers[step.key]}
                  onChange={(e) => setAnswers((a) => ({ ...a, [step.key]: e.target.value }))}
                  className="pr-10 text-[16px]"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[14px] text-text-tertiary">
                  {step.suffix}
                </span>
              </div>

              {step.key === "pyeong" && showOneRoomType && (
                <div className="space-y-2.5 pt-2">
                  <Label>원룸 형태를 알려주세요</Label>
                  {ONE_ROOM_TYPE_OPTIONS.map((option) => {
                    const selected = answers.oneRoomType === option
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setAnswers((a) => ({ ...a, oneRoomType: option }))}
                        className={cn(
                          "flex min-h-11 w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand/20",
                          selected
                            ? "border-brand bg-brand/5"
                            : "border-border bg-card active:bg-surface-subtle",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                            selected ? "border-brand" : "border-border",
                          )}
                        >
                          {selected && <span className="size-2.5 rounded-full bg-brand" />}
                        </span>
                        <span
                          className={cn(
                            "text-[14px] font-bold",
                            selected ? "text-brand" : "text-text-primary",
                          )}
                        >
                          {option}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {step.type === "address" && (
            <div className="space-y-2">
              <Input
                placeholder="도로명, 지번, 건물명으로 검색"
                value={answers.address}
                onChange={(e) => setAnswers((a) => ({ ...a, address: e.target.value }))}
              />
              <p className="text-[12px] text-text-tertiary">
                예) 학동로231 · 상세주소는 필요 없어요
              </p>
            </div>
          )}

          {step.type === "contact" && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">이름</Label>
                <Input
                  id="name"
                  placeholder="홍길동"
                  value={answers.name}
                  onChange={(e) => setAnswers((a) => ({ ...a, name: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">연락처</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="010-0000-0000"
                  value={answers.phone}
                  onChange={(e) => setAnswers((a) => ({ ...a, phone: e.target.value }))}
                />
              </div>
              <p className="text-[12px] text-text-tertiary">
                입력하신 정보로 견적과 함께 상담 신청이 접수돼요.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 border-t border-border bg-surface-page px-6 py-4">
        <Button size="lg" className="w-full" disabled={!isAnswered} onClick={goNext}>
          {isLastStep ? "상담 신청하기" : "다음"}
        </Button>
      </div>
    </div>
  )
}
