import Image from "next/image"
import Link from "next/link"

const SERVICES = [
  {
    name: "입주청소",
    description: "새집 입주 전 전문 청소",
    icon: "/icons/icon-move-in.png",
  },
  {
    name: "이사청소",
    description: "이사 전후 깔끔하게",
    icon: "/icons/icon-moving.png",
  },
]

export function ServiceGrid() {
  return (
    <section className="px-6">
      <h2 className="mb-4 text-[18px] font-bold leading-snug text-text-primary">
        사장이 직접 방문하는 맞춤 청소
      </h2>
      <div className="grid grid-cols-2 gap-3.5">
        {SERVICES.map((service) => (
          <Link
            key={service.name}
            href={`/apply?service=${encodeURIComponent(service.name.replace(" ", ""))}`}
            className="flex h-[152px] flex-col justify-between overflow-hidden rounded-xl bg-card p-4 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
          >
            <div>
              <p className="text-[16px] font-bold text-text-primary">{service.name}</p>
              <p className="mt-1 text-[12px] leading-snug text-text-secondary">
                {service.description}
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src={service.icon}
                alt=""
                width={64}
                height={64}
                className="size-16 object-contain"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
