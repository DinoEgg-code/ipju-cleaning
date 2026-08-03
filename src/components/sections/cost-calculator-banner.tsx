import Image from "next/image"

export function CostCalculatorBanner() {
  return (
    <section className="px-6">
      <a
        href={`/apply?service=${encodeURIComponent("입주청소")}`}
        className="flex min-h-[80px] items-center justify-between gap-3 rounded-xl bg-card p-4 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
      >
        <div>
          <p className="text-[16px] font-bold text-text-primary">
            나의 청소 비용 계산기
          </p>
          <p className="mt-1 text-[13px] text-text-secondary">
            1분만에 예상 견적 확인하기
          </p>
        </div>
        <Image
          src="/icons/icon-calculator.png"
          alt=""
          width={64}
          height={64}
          className="size-16 shrink-0 object-contain"
        />
      </a>
    </section>
  )
}
