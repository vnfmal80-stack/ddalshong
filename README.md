# 너희 반 앱

React + TypeScript + Vite 기반 웹앱. 백엔드는 Supabase.

## 실행

```bash
npm install
npm run dev
```

## 환경변수

`.env.example`을 `.env.local`로 복사한 뒤 값을 채웁니다. (`.env.local`은 git에 올라가지 않습니다)

| 변수 | 설명 |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase 프로젝트 URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key (`sb_publishable_...`) |

## Supabase 사용법

```ts
import { supabase } from './lib/supabase'

const { data, error } = await supabase.from('students').select('*')
```

## 스크립트

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` | 타입 검사 + 프로덕션 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run lint` | Oxlint |
