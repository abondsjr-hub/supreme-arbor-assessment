import type { Cleanup } from '../types/assessment'
import { CLEANUP_OPTIONS } from '../types/assessment'

interface Props {
  data: Cleanup
  onChange: (data: Partial<Cleanup>) => void
}

export default function Section5_Cleanup({ data, onChange }: Props) {
  const toggleOption = (opt: string) => {
    const next = data.options.includes(opt)
      ? data.options.filter(o => o !== opt)
      : [...data.options, opt]
    onChange({ options: next })
  }

  const sp = data.surfaceProtection

  const updateSP = (updates: Partial<typeof sp>) => {
    onChange({ surfaceProtection: { ...sp, ...updates } })
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 5: Cleanup & Protection</h2>
        <p className="text-sm text-gray-500 mt-1">Document debris removal and surface protection needs.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Cleanup Options</label>
        <div className="grid grid-cols-2 gap-2">
          {CLEANUP_OPTIONS.map(opt => (
            <label key={opt} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={data.options.includes(opt)}
                onChange={() => toggleOption(opt)}
                className="w-4 h-4 text-green-600 rounded"
              />
              <span className="text-sm text-gray-800">{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Surface Protection</label>
        <div className="space-y-2">
          <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="checkbox"
              checked={sp.turfProtection.selected}
              onChange={e => updateSP({ turfProtection: { ...sp.turfProtection, selected: e.target.checked } })}
              className="w-4 h-4 text-green-600 rounded"
            />
            <span className="text-sm text-gray-800">Turf protection</span>
          </label>
          {sp.turfProtection.selected && (
            <div className="ml-4 pl-4 border-l-2 border-green-400">
              <label className="block text-xs font-medium text-gray-600 mb-1">Recovery Notes</label>
              <textarea
                value={sp.turfProtection.recoveryNotes}
                onChange={e => updateSP({ turfProtection: { ...sp.turfProtection, recoveryNotes: e.target.value } })}
                placeholder="Describe turf recovery requirements..."
                rows={2}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              />
            </div>
          )}

          <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="checkbox"
              checked={sp.drivewayProtection}
              onChange={e => updateSP({ drivewayProtection: e.target.checked })}
              className="w-4 h-4 text-green-600 rounded"
            />
            <span className="text-sm text-gray-800">Driveway protection</span>
          </label>

          <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <input
              type="checkbox"
              checked={sp.otherProtection.selected}
              onChange={e => updateSP({ otherProtection: { ...sp.otherProtection, selected: e.target.checked } })}
              className="w-4 h-4 text-green-600 rounded"
            />
            <span className="text-sm text-gray-800">Other</span>
          </label>
          {sp.otherProtection.selected && (
            <div className="ml-4 pl-4 border-l-2 border-green-400">
              <label className="block text-xs font-medium text-gray-600 mb-1">Describe</label>
              <input
                type="text"
                value={sp.otherProtection.customDescription}
                onChange={e => updateSP({ otherProtection: { ...sp.otherProtection, customDescription: e.target.value } })}
                placeholder="Describe other protection needed..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea
          value={data.notes}
          onChange={e => onChange({ notes: e.target.value })}
          placeholder="Additional cleanup notes..."
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
      </div>
    </div>
  )
}
