/**
 * 로컬 개발 서버 (배포에는 사용되지 않습니다).
 *
 * 정적 파일과 /api/news 를 한 포트에서 함께 띄웁니다. Live Server로는
 * /api 가 뜨지 않기 때문에 필요합니다. (PRD §4 · §8)
 *
 * api/news.js 의 핸들러를 그대로 import 해서 Vercel과 동일한
 * req.query / res.status().json() 인터페이스만 흉내냅니다.
 * 배포용 코드에 로컬 전용 분기가 생기지 않도록 하기 위함입니다.
 *
 *   실행: npm run dev   →   http://localhost:3000
 */

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

import handler from './api/news.js';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT) || 3000; // 네이버 개발자센터에 등록한 포트

// Vercel이 대시보드 환경변수를 주입하는 것과 같은 역할.
// .env.local 은 커밋되지 않으며, 값은 이 프로세스 안에만 존재합니다.
try {
  process.loadEnvFile('.env.local');
} catch {
  console.warn('⚠️  .env.local 을 읽지 못했습니다. NCP_APIGW_API_KEY_ID / NCP_APIGW_API_KEY 를 확인하세요.');
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

/** Vercel의 res 객체 중 핸들러가 쓰는 부분만 구현합니다. */
function createResponseAdapter(res) {
  let statusCode = 200;
  return {
    status(code) {
      statusCode = code;
      return this;
    },
    json(body) {
      const payload = JSON.stringify(body);
      res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(payload);
    },
  };
}

async function serveStatic(pathname, res) {
  const relativePath = pathname === '/' ? 'index.html' : pathname.slice(1);

  // 경로 탈출(../) 차단 — 개발 서버라도 저장소 밖 파일을 내보내지 않습니다.
  const filePath = join(ROOT, normalize(relativePath));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403).end('Forbidden');
    return;
  }

  try {
    const file = await readFile(filePath);
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[extname(filePath)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(file);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (url.pathname === '/api/news') {
    const query = Object.fromEntries(url.searchParams);
    try {
      await handler({ query, method: req.method }, createResponseAdapter(res));
    } catch (error) {
      console.error('[dev-server] 핸들러 예외:', error);
      if (!res.writableEnded) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: '일시적인 오류입니다. 다시 시도해주세요.', items: [] }));
      }
    }
    return;
  }

  await serveStatic(url.pathname, res);
});

server.listen(PORT, () => {
  console.log(`▶ news-search dev server — http://localhost:${PORT}`);
});
