import type { Metadata } from 'next'
import './globals.css'
import BottomNav from '@/components/BottomNav'

export const metadata: Metadata = {
  title: '오늘가 — 항공권 가격 잠금 적금',
  description: '그 항공권, 오늘 값으로 박제했다.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="bg-toss-lightgray min-h-screen">
        <div className="max-w-[480px] mx-auto bg-white min-h-screen pb-[72px] relative shadow-sm">
          {children}
        </div>
        <BottomNav />
      </body>
    </html>
  )
}
