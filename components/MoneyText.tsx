interface Props {
  amount: number
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  suffix?: string
  strike?: boolean
}

const sizeMap = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-xl font-bold',
  xl: 'text-3xl font-bold',
}

export default function MoneyText({ amount, className = '', size = 'md', suffix = '원', strike }: Props) {
  return (
    <span
      className={`font-pretendard tabular-nums ${sizeMap[size]} ${strike ? 'line-through opacity-60' : ''} ${className}`}
    >
      {amount.toLocaleString('ko-KR')}
      {suffix}
    </span>
  )
}
