# 오늘가 ✈️

> 그 항공권, 오늘 값으로 박제했다.

토스뱅크 아이디어톤용 프로토타입. 실제 결제·백엔드 없이 목업 데이터 + localStorage로 동작하는 모바일 웹앱.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속 — 모바일 뷰(480px)로 확인하면 좋아요.

## Vercel 배포

```bash
npm install -g vercel
vercel --prod
```

또는 GitHub에 push 후 [vercel.com](https://vercel.com)에서 Import.

## 데모 시나리오

1. **상품 탭** → 목적지 카드 탭
2. 4단계 플로우 → 박제 완료
3. **내 여행 탭** → 계획 카드 탭 → 진행 현황 확인
4. **"데모 — 시간 빨리감기"** 버튼으로 +30일/+90일 → 시중가 ↑, 이득 ↑
5. **"이번 달 납입하기"** 반복 → 게이지 채우기
6. 만기 도달 → 발권 완료 화면

## 구조

```
app/
  page.tsx          홈 (계좌 현황 + 활성 플랜 + 시세 티커)
  products/         상품 선택 (목적지 카드 그리드)
  plans/            내 여행 (활성/완료 목록)
  new/              4단계 생성 플로우
  plan/[id]/        진행 현황 (시그니처 PriceCompareWidget)
  profile/          전체 (데모 컨트롤 + 통계)
components/
  PriceCompareWidget  시그니처: 시중가 vs 잠금가 이득 표시
  ProgressGauge       납입 진행 게이지
  DDayBadge           D-N 카운트다운 뱃지
  DestinationCard     목적지 카드
  MoneyText           tabular-nums 금액 표시
  StepHeader          단계 표시 헤더
  BottomNav           하단 탭 내비게이션
lib/
  types.ts          타입 정의
  mockData.ts       목적지 6곳 + 계좌 목업
  simulation.ts     시중가 시뮬레이션 + 유틸
hooks/
  usePlans.ts       localStorage 기반 상태 관리
```
