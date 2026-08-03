import { calculateQuote, formatQuoteSummary, type QuoteInput } from "@/lib/pricing"

async function refreshAccessToken(): Promise<string> {
  const response = await fetch("https://kauth.kakao.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: process.env.KAKAO_REST_API_KEY ?? "",
      client_secret: process.env.KAKAO_CLIENT_SECRET ?? "",
      refresh_token: process.env.KAKAO_REFRESH_TOKEN ?? "",
    }),
  })

  const data = await response.json()
  if (!response.ok) {
    throw new Error(`카카오 토큰 갱신 실패: ${JSON.stringify(data)}`)
  }
  // 카카오는 만료가 임박하면 새 refresh_token을 내려줄 수 있다 — 갱신되면 .env.local을
  // 수동으로 업데이트해야 하므로 눈에 띄게 로그로 남긴다.
  if (data.refresh_token) {
    console.warn(
      "[notify-quote] 카카오가 새 refresh_token을 발급했습니다. .env.local의 KAKAO_REFRESH_TOKEN을 갱신하세요:",
      data.refresh_token,
    )
  }
  return data.access_token as string
}

async function sendKakaoMemo(accessToken: string, text: string): Promise<void> {
  const templateObject = {
    object_type: "text",
    text,
    link: {
      web_url: "http://localhost:3000",
      mobile_web_url: "http://localhost:3000",
    },
  }

  const response = await fetch("https://kapi.kakao.com/v2/api/talk/memo/default/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ template_object: JSON.stringify(templateObject) }),
  })

  if (!response.ok) {
    const data = await response.json().catch(() => null)
    throw new Error(`카카오 메시지 전송 실패: ${JSON.stringify(data)}`)
  }
}

export async function POST(request: Request) {
  try {
    const answers = (await request.json()) as QuoteInput
    const result = calculateQuote(answers)
    const summary = formatQuoteSummary(answers, result)

    const accessToken = await refreshAccessToken()
    await sendKakaoMemo(accessToken, `[새 견적 접수]\n${summary}`)

    return Response.json({ ok: true })
  } catch (error) {
    // 이 알림은 고객 경험에 영향을 주면 안 되는 백그라운드 작업이라, 실패해도 항상 200으로
    // 응답한다 — 클라이언트는 결과를 확인하지 않고 fire-and-forget으로 호출한다.
    console.error("[notify-quote] 실패:", error)
    return Response.json({ ok: false })
  }
}
