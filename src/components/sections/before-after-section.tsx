import { ImageOff } from "lucide-react"

// TODO: 실제 시공 전/후 사진 준비되는 대로 이 플레이스홀더를 실제 이미지로 교체할 것.
// AI 생성 이미지로 대체 금지 — 실제 시공 결과가 아닌 이미지를 넣으면 소비자 기만이 됨.
const PLACEHOLDER_COUNT = 4

export function BeforeAfterSection() {
  return (
    <section className="px-6">
      <div>
        <h2 className="mb-4 text-[18px] font-bold leading-snug text-text-primary">
          시공 사례
        </h2>
        <div className="grid grid-cols-2 gap-3.5">
          {Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
            <div
              key={index}
              className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl bg-surface-subtle p-6 text-center shadow-[var(--shadow-card)]"
            >
              <div className="flex size-8 items-center justify-center rounded-xl bg-surface-muted">
                <ImageOff className="size-4 text-text-tertiary" strokeWidth={1.5} />
              </div>
              <p className="text-[13px] leading-normal text-text-tertiary">
                실제 시공사진
                <br />
                준비중입니다
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
