# news-search

키워드를 넣으면 관련 뉴스를 카드로 모아 보여주는 뉴스 검색 사이트.

사양은 [`PRD.md`](./PRD.md)(요구사항)와 [`DESIGN.md`](./DESIGN.md)(디자인 토큰 단일 출처)에 있습니다.

---

## 구조

```
api/news.js      네이버 API 프록시 — API 키를 아는 유일한 파일
index.html       단일 페이지
style.css        DESIGN.md 토큰 구현
script.js        상태 머신 (검색 / 정렬 / 좁히기)
dev-server.js    로컬 개발 서버 (배포에는 사용되지 않음)
```

외부 API는 **NAVER API HUB**(네이버클라우드 플랫폼)입니다. 검색 API가 2026-06-25부로 이관되어, 구 방식(`openapi.naver.com` + `X-Naver-Client-*`)은 동작하지 않습니다.

브라우저는 HUB를 직접 호출하지 않습니다. 항상 `/api/news`를 거칩니다.

```
[브라우저] ──q, sort──▶ [/api/news] ──키 첨부──▶ [NAVER API HUB]
                             ↑
                   키는 여기서 한 발짝도 나가지 않음
```

---

## 로컬 실행

정적 파일만 열면 `/api/news`가 뜨지 않습니다. 아래 명령으로 둘을 함께 띄웁니다.

```bash
npm run dev     # → http://localhost:3000
```

의존성 설치는 필요 없습니다 (외부 패키지 0개, Node 20.12+ 내장 기능만 사용).

### 환경변수

프로젝트 루트에 `.env.local`을 만들고 **NAVER API HUB 콘솔**에서 발급받은 값을 넣습니다. 이 파일은 `.gitignore`에 등록되어 있어 커밋되지 않습니다.

```
NCP_APIGW_API_KEY_ID=HUB에서_발급받은_Client_ID
NCP_APIGW_API_KEY=HUB에서_발급받은_Client_Secret
```

템플릿은 [`.env.example`](./.env.example)에 있습니다.

> 환경변수 이름은 **밑줄**, HTTP 헤더 이름은 **하이픈**입니다. 헤더 쪽은 네이버가 정한 규격이라 그대로 씁니다.
> `NCP_APIGW_API_KEY_ID` → `X-NCP-APIGW-API-KEY-ID` / `NCP_APIGW_API_KEY` → `X-NCP-APIGW-API-KEY`

---

## 배포 (Vercel)

1. GitHub 저장소를 Vercel에 연결합니다. 빌드 설정은 필요 없습니다 (정적 파일 + `api/` 자동 인식).
2. **Settings → Environment Variables**에 `NCP_APIGW_API_KEY_ID`, `NCP_APIGW_API_KEY` 두 개를 등록합니다.
3. 환경변수 등록 후 **반드시 재배포**합니다. 등록만 하고 재배포하지 않으면 함수가 이전 환경으로 돌아 401이 납니다.

### 배포 후 확인

- 배포 주소에서 검색이 동작하는가
- F12 → Sources / Network 에서 키가 보이지 않는가
- Network 탭에 `naverapihub.apigw.ntruss.com` 직접 호출이 없는가 (있으면 안 됩니다)

---

## API

```
GET /api/news?q={검색어}&sort={sim|date}&start={1..1000}
```

| 파라미터 | 기본값 | 비고 |
|---|---|---|
| `q` | — | 필수. 비어 있으면 400 |
| `sort` | `sim` | `sim`(정확도순) \| `date`(최신순). 그 외 값은 `sim`으로 강제 |
| `start` | `1` | 1–1000. `display`는 20 고정 |

**성공 응답**

```json
{
  "query": "AI", "sort": "sim", "start": 1, "display": 20, "total": 12345,
  "items": [{
    "title": "제목",
    "summary": "요약",
    "link": "https://…",
    "source": "example.com",
    "pubDateISO": "2026-08-18T00:30:00.000Z",
    "pubDateText": "2026.08.18 09:30",
    "image": "https://…/thumb.jpg"
  }]
}
```

`title`·`summary`는 서버에서 HTML 태그 제거·엔티티 디코딩·공백 정리를 마친 순수 텍스트입니다. 따라서 클라이언트는 `textContent`만 쓰면 되고, `innerHTML`을 쓰지 않습니다.

### 대표 이미지 (`image`)

**HUB 응답에는 이미지 필드가 없습니다.** `items[]`가 주는 것은 `title`, `description`, `link`, `originallink`, `pubDate` 다섯 개뿐입니다.

그래서 서버가 원문 페이지의 `<head>`에서 `og:image`(없으면 `twitter:image`)를 읽어 채웁니다.

- 20건을 **동시에** 조회합니다 (실측 전체 ~0.7초)
- 건당 타임아웃 3초, `<head>` 앞 96KB만 읽고 연결을 끊습니다 — 본문은 내려받지 않습니다
- 실패해도 해당 건만 `"image": null`이 되고, 검색 결과 자체는 정상 응답합니다
- 클라이언트는 이미지 로드 실패 시(핫링크 차단·404·mixed content) 썸네일을 DOM에서 제거해 빈 자리를 남기지 않습니다

**에러 응답** — 실패해도 모양이 같습니다.

```json
{ "error": "사용자에게 보여줄 문구", "items": [] }
```

| 상황 | 상태 코드 | 문구 |
|---|---|---|
| 검색어 없음 | 400 | 검색어를 입력해주세요. |
| 인증 실패 / 경로 오류 (HUB 401·403·404, `SE05`) | 500 | 서버 설정에 문제가 있습니다. |
| 호출 한도 초과 | 429 | 오늘 요청이 많습니다. 잠시 후 다시 시도해주세요. |
| 그 외 | 502 | 일시적인 오류입니다. 다시 시도해주세요. |

원본 에러 메시지와 스택은 응답에 싣지 않고 서버 로그에만 남깁니다.

### HUB 오류 응답의 두 가지 형태

상류(HUB)는 오류를 두 모양으로 돌려주며, `api/news.js`는 둘 다 파싱합니다.

```json
{ "errorCode": "SE01", "errorMessage": "..." }                          // 평면형 — 검색 로직 (SE01~SE06, SE99)
{ "error": { "errorCode": "200", "message": "...", "details": "..." } }  // 중첩형 — API Gateway 인증·경로
```

> 인증 실패의 `errorCode`는 **`"200"`**입니다. HTTP 200처럼 보이지만 HTTP 상태는 401입니다.
> 그래서 **HTTP 상태 코드를 먼저 보고 분기**합니다. `errorCode`만 읽으면 인증 오류를 놓칩니다.

---

## 커밋 전 자가 점검

```bash
git status              # .env.local 이 목록에 없어야 함
grep -rn "NCP_APIGW_API_KEY" . --exclude-dir=node_modules --exclude=.env.local
                        # api/news.js 의 process.env 참조 외에는 나오면 안 됨
```
