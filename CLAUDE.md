# CLAUDE.md

## Git 안전 규칙

- `git reset --hard`, `git push -f`, `git clean -fd` 는 실행 전 반드시 사용자에게 확인받을 것
- `.env.local` 은 어떤 경우에도 읽거나 커밋하지 않을 것
- 커밋 전 `git status` 로 `.env.local` 포함 여부를 확인할 것
