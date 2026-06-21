'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const tabs = [
  {
    href: '/',
    label: '홈',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1v-9.5z"
          stroke={active ? '#3182F6' : '#6B7684'}
          strokeWidth="1.8"
          strokeLinejoin="round"
          fill={active ? '#EEF5FF' : 'none'}
        />
        <path d="M9 21V13h6v8" stroke={active ? '#3182F6' : '#6B7684'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    href: '/products',
    label: '상품',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 12h14M12 5l7 7-7 7"
          stroke={active ? '#3182F6' : '#6B7684'}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="5" cy="12" r="2" fill={active ? '#3182F6' : '#6B7684'} />
      </svg>
    ),
  },
  {
    href: '/plans',
    label: '내 여행',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect
          x="3" y="6" width="18" height="15" rx="2"
          stroke={active ? '#3182F6' : '#6B7684'}
          strokeWidth="1.8"
          fill={active ? '#EEF5FF' : 'none'}
        />
        <path d="M16 2v4M8 2v4M3 10h18" stroke={active ? '#3182F6' : '#6B7684'} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8 14h4M8 17.5h8" stroke={active ? '#3182F6' : '#6B7684'} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: '/profile',
    label: '전체',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 6h16M4 12h16M4 18h16"
          stroke={active ? '#3182F6' : '#6B7684'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

export default function BottomNav() {
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-t border-toss-border safe-bottom">
      <div className="max-w-[480px] mx-auto flex">
        {tabs.map((tab) => {
          const active = isActive(tab.href)
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex-1 flex flex-col items-center gap-1 py-3 transition-opacity active:opacity-60"
            >
              {tab.icon(active)}
              <span className={`text-[11px] font-medium ${active ? 'text-toss-blue' : 'text-toss-gray'}`}>
                {tab.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
