import type { MaterialRiskFlags } from '../types/assessment'
import { RISK_FLAGS } from '../types/assessment'

interface Props {
  data: MaterialRiskFlags
  onChange: (data: Partial<MaterialRiskFlags>) => void
}

export default function Section8_RiskFlags({ data, onChange }: Props) {
  const toggleFlag = (flag: string) => {
    const next = data.flags.includes(flag)
      ? data.flags.filter(f => f !== flag)
      : [...data.flags, flag]
    onChange({ flags: next })
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 8: Material Risk Flags</h2>
        <p className="text-sm text-gray-500 mt-1">Check all high-risk factors identified during assessment.</p>
      </div>

      <div className="space-y-2">
        {RISK_FLAGS.map(flag => (
          <label key={flag} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="checkbox"
              checked={data.flags.includes(flag)}
              onChange={() => toggleFlag(flag)}
              className="w-4 h-4 text-red-500 rounded"
            />
            <span className="text-sm text-gray-800">{flag}</span>
          </label>
        ))}

        <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
          <input
            type="checkbox"
            checked={data.other.selected}
            onChange={e => onChange({ other: { ...data.other, selected: e.target.checked } })}
            className="w-4 h-4 text-red-500 rounded"
          />
          <span className="text-sm text-gray-800">Other</span>
        </label>
        {data.other.selected && (
          <div className="ml-4 pl-4 border-l-2 border-red-400">
            <label className="block text-xs font-medium text-gray-600 mb-1">Describe custom risk</label>
            <input
              type="text"
              value={data.other.description}
              onChange={e => onChange({ other: { ...data.other, description: e.target.value } })}
              placeholder="Describe the specific risk..."
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        )}
      </div>

      {data.flags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {data.flags.map(f => (
            <span key={f} className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">{f}</span>
          ))}
          {data.other.selected && data.other.description && (
            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">{data.other.description}</span>
          )}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Risk Summary Notes</label>
        <textarea
          value={data.notes}
          onChange={e => onChange({ notes: e.target.value })}
          placeholder="Summarize all risk observations. Include high-risk factors from previous sections."
          rows={4}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
      </div>
    </div>
  )
}
