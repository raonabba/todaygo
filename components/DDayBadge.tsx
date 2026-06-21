export default function DDayBadge({ days }: { days: number }) {
  if (days === 0) {
    return (
      <span className="bg-toss-mint text-white text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
        D-DAY ✈️
      </span>
    )
  }
  return (
    <span className="bg-toss-blue text-white text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
      D-{days}
    </span>
  )
}
