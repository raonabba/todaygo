export default function ProgressGauge({
  percent,
  paid,
  total,
}: {
  percent: number
  paid: number
  total: number
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-toss-gray">
        <span>{paid}/{total}회 납입 완료</span>
        <span>{percent}%</span>
      </div>
      <div className="h-2 bg-toss-lightgray rounded-full overflow-hidden">
        <div
          className="h-full bg-toss-blue rounded-full transition-all duration-700"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
