interface Props {
  current: number
  total: number
}

const SECTION_NAMES = [
  'Property Info',
  'Client Work',
  'Tree Data',
  'Site Access',
  'Cleanup',
  'Stumps',
  'Utilities',
  'Risk Flags',
  'Photos',
  'Analyst Notes',
  'Signatures',
]

export default function ProgressIndicator({ current, total }: Props) {
  const pct = Math.round((current / total) * 100)
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">
            Section {current} of {total}: <span className="text-green-700">{SECTION_NAMES[current - 1]}</span>
          </span>
          <span className="text-sm text-gray-500">{pct}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  )
}
