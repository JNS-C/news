/**
 * 뉴스 검색 API 프록시 (Vercel Serverless Function)
 * 외부 API는 NAVER API HUB(네이버클라우드 플랫폼)입니다. (PRD §4.1)
 *
 * 이 파일은 API 키를 아는 유일한 곳입니다. 브라우저는 HUB를
 * 직접 호출하지 않고 항상 이 함수를 거칩니다. (PRD §4.2)
 *
 *   [브라우저] --q, sort--> [/api/news] --키 첨부--> [네이버]
 *
 * 키는 process.env로만 읽으며, 응답 어디에도 실리지 않습니다.
 */

// NAVER API HUB (네이버클라우드 플랫폼). 검색 API가 2026-06-25부로 이관되었습니다.
// 구 방식(openapi.naver.com + X-Naver-Client-*)은 더 이상 사용하지 않습니다. (PRD §4.1)
const HUB_ENDPOINT = 'https://naverapihub.apigw.ntruss.com/search/v1/news';
const DISPLAY = 20; // PRD §8: 수업 범위는 20 고정
const START_MAX = 1000; // start 상한

/** 사용자에게 보여줄 문구. 원본 에러 메시지는 절대 노출하지 않습니다. (PRD §F6) */
const MESSAGES = {
  emptyQuery: '검색어를 입력해주세요.',
  misconfigured: '서버 설정에 문제가 있습니다.',
  rateLimited: '오늘 요청이 많습니다. 잠시 후 다시 시도해주세요.',
  transient: '일시적인 오류입니다. 다시 시도해주세요.',
};

/**
 * HTML 엔티티 치환표.
 *
 * 순서가 중요합니다. `&amp;`를 반드시 **마지막에** 풀어야 합니다.
 * 먼저 풀면 `&amp;lt;` 가 `&lt;` 를 거쳐 `<` 까지 이중 디코딩되어,
 * 태그를 제거하는 함수가 오히려 태그를 만들어내게 됩니다.
 */
const ENTITIES = [
  [/&quot;/g, '"'],
  [/&lt;/g, '<'],
  [/&gt;/g, '>'],
  [/&#0?39;/g, "'"],
  [/&apos;/g, "'"],
  [/&nbsp;/g, ' '],
  [/&amp;/g, '&'],
];

/** 태그 제거 → 엔티티 디코딩 → 공백 정리. (PRD §F7) */
function clean(raw) {
  let text = String(raw ?? '').replace(/<[^>]*>/g, '');
  for (const [pattern, char] of ENTITIES) text = text.replace(pattern, char);
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * 한국 시간대 고정 포맷터.
 *
 * Vercel 서버는 UTC로 돌기 때문에 `d.getFullYear()` 류를 쓰면 배포 후에만
 * 9시간이 어긋납니다. 로컬(KST)에서는 재현되지 않는 버그라 timeZone을 명시합니다.
 * hourCycle: 'h23' 은 자정이 24시로 나오는 것을 막습니다.
 */
const KST_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

/** RFC 1123 문자열 → ISO(상대시각 계산용) + 한국식 표시 문자열. (PRD §F7) */
function formatPubDate(pubDate) {
  const date = new Date(pubDate);
  if (Number.isNaN(date.getTime())) return { pubDateISO: '', pubDateText: '' };

  const parts = {};
  for (const part of KST_FORMATTER.formatToParts(date)) parts[part.type] = part.value;

  return {
    pubDateISO: date.toISOString(),
    pubDateText: `${parts.year}.${parts.month}.${parts.day} ${parts.hour}:${parts.minute}`,
  };
}

/** 언론사명은 응답에 없으므로 원문 링크의 도메인에서 뽑습니다. (PRD §4.1) */
function extractSource(originallink, link) {
  try {
    return new URL(originallink || link).hostname.replace(/^www\./, '');
  } catch {
    return '출처 미상';
  }
}

function normalizeItem(item) {
  return {
    title: clean(item.title),
    summary: clean(item.description),
    // 원문 링크 우선, 없으면 네이버 뉴스 링크. (PRD §F3)
    link: item.originallink || item.link || '',
    source: extractSource(item.originallink, item.link),
    ...formatPubDate(item.pubDate),
  };
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * HUB의 오류 응답은 두 형태로 옵니다. (PRD §F6)
 *
 *   평면형  { errorCode: 'SE01', errorMessage: '...' }
 *           → 검색 로직 오류 (SE01~SE06, SE99)
 *   중첩형  { error: { errorCode, message, details } }
 *           → API Gateway 인증·경로 오류
 *
 * errorCode 하나만 읽으면 Gateway 인증 오류를 통째로 놓칩니다.
 * 로깅 용도로만 쓰며, 여기서 나온 문자열은 클라이언트로 나가지 않습니다.
 */
function parseUpstreamError(raw) {
  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return { shape: 'unparsable', code: null, message: null };
  }

  if (payload?.error && typeof payload.error === 'object') {
    return {
      shape: 'gateway',
      code: payload.error.errorCode ?? null,
      message: payload.error.message ?? null,
      details: payload.error.details ?? null,
    };
  }

  if (payload?.errorCode || payload?.errorMessage) {
    return {
      shape: 'search',
      code: payload.errorCode ?? null,
      message: payload.errorMessage ?? null,
    };
  }

  return { shape: 'unknown', code: null, message: null };
}

export default async function handler(req, res) {
  const params = req.query ?? {};
  const query = String(params.q ?? '').trim();
  // 화이트리스트 검증. 그 외 값은 기본값 'sim'(정확도순)으로 강제합니다. (PRD §F4)
  const sort = params.sort === 'date' ? 'date' : 'sim';
  const start = clamp(Number.parseInt(params.start, 10) || 1, 1, START_MAX);

  if (!query) {
    return res.status(400).json({ error: MESSAGES.emptyQuery, items: [] });
  }

  const clientId = process.env.NCP_APIGW_API_KEY_ID;
  const clientSecret = process.env.NCP_APIGW_API_KEY;
  if (!clientId || !clientSecret) {
    console.error('[api/news] NCP_APIGW_API_KEY_ID / NCP_APIGW_API_KEY 환경변수가 없습니다.');
    return res.status(500).json({ error: MESSAGES.misconfigured, items: [] });
  }

  // 공백은 %20으로 인코딩되어야 합니다. URLSearchParams는 '+'로 바꾸므로 쓰지 않습니다.
  const url =
    `${HUB_ENDPOINT}?query=${encodeURIComponent(query)}` +
    `&display=${DISPLAY}&start=${start}&sort=${sort}&format=json`;

  let upstream;
  try {
    upstream = await fetch(url, {
      headers: {
        // HUB 인증 헤더 이름은 네이버가 정한 규격이라 하이픈 표기 그대로 씁니다.
        // 값의 출처는 환경변수 NCP_APIGW_API_KEY_ID / NCP_APIGW_API_KEY 입니다.
        'X-NCP-APIGW-API-KEY-ID': clientId,
        'X-NCP-APIGW-API-KEY': clientSecret,
      },
    });
  } catch (error) {
    console.error('[api/news] HUB 요청 실패:', error);
    return res.status(502).json({ error: MESSAGES.transient, items: [] });
  }

  if (!upstream.ok) {
    // 본문은 서버 로그에만. 응답에는 싣지 않습니다.
    const raw = await upstream.text().catch(() => '');
    const upstreamError = parseUpstreamError(raw);
    console.error(
      `[api/news] HUB ${upstream.status} [${upstreamError.shape}]` +
        ` code=${upstreamError.code} message=${upstreamError.message}` +
        (upstreamError.details ? ` details=${upstreamError.details}` : '')
    );

    // HTTP 상태 코드를 먼저 보고 분기합니다. 본문 형태는 그다음입니다.
    if (upstream.status === 401 || upstream.status === 403) {
      // Gateway 인증 실패 — 헤더 이름이 틀렸거나 키가 등록되지 않은 경우.
      return res.status(500).json({ error: MESSAGES.misconfigured, items: [] });
    }
    if (upstream.status === 429) {
      return res.status(429).json({ error: MESSAGES.rateLimited, items: [] });
    }
    if (upstream.status === 404 || upstreamError.code === 'SE05') {
      // 경로가 틀렸거나 존재하지 않는 검색 API — 사용자가 아니라 설정 문제입니다.
      return res.status(500).json({ error: MESSAGES.misconfigured, items: [] });
    }
    return res.status(502).json({ error: MESSAGES.transient, items: [] });
  }

  let payload;
  try {
    payload = await upstream.json();
  } catch (error) {
    console.error('[api/news] 응답 JSON 파싱 실패:', error);
    return res.status(502).json({ error: MESSAGES.transient, items: [] });
  }

  return res.status(200).json({
    query,
    sort,
    start,
    display: DISPLAY,
    total: payload.total ?? 0,
    items: (payload.items ?? []).map(normalizeItem),
  });
}
