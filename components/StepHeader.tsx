interface Props {
  step: number
  total: number
  title: string
  subtitle?: string
  onBack?: () => void
}

export default function StepHeader({ step, total, title, subtitle, onBack }: Props) {
  return (
    <div className="px-5 pt-5 pb-2">
      <div className="flex items-center gap-3 mb-5">
        {onBack && (
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-toss-lightgray transition-colors"
            aria-label="뒤로"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18l-6-6 6-6"
                stroke="#191F28"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
        <div className="flex gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i < step ? 'bg-toss-blue w-7' : 'bg-toss-border w-4'
              }`}
            />
          ))}
        </div>
      </div>
      <h1 className="text-2xl font-bold text-toss-ink leading-tight whitespace-pre-line">{title}</h1>
      {subtitle && <p className="mt-1.5 text-sm text-toss-gray">{subtitle}</p>}
    </div>
  )
}
