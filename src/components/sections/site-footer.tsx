const PHONE_NUMBER = "010-1234-5678"

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto max-w-5xl text-[13px] leading-relaxed text-text-tertiary">
        <p className="font-bold text-text-secondary">헬로클린</p>
        {/* TODO: 대표자명 / 사업자등록번호 등록 예정 */}
        <p className="mt-1">대표자명 및 사업자등록번호 등록 예정</p>
        {/* TODO: 실제 서비스 가능 지역으로 교체 */}
        <p>서비스 가능 지역은 상담 시 안내드립니다</p>
        <p className="mt-1">문의전화 {PHONE_NUMBER}</p>
        <p className="mt-4">© {new Date().getFullYear()} 헬로클린. All rights reserved.</p>
      </div>
    </footer>
  )
}
