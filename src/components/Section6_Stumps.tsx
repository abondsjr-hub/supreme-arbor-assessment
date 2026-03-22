import type { StumpData, StumpEntry } from '../types/assessment'

interface Props {
  data: StumpData
  onChange: (data: Partial<StumpData>) => void
}

const emptyStump = (id: number): StumpEntry => ({
  stumpId: id,
  treeReference: '',
  diameter: '',
  surfaceRootsVisible: null,
  closeToStructure: null,
  notes: '',
})

const YesNo = ({ label, value, onChange }: { label: string; value: boolean | null; onChange: (v: boolean) => void }) => (
  <div>
    <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
    <div className="flex gap-2">
      {[true, false].map(v => (
        <button
          key={String(v)}
          onClick={() => onChange(v)}
          className={`flex-1 py-1.5 rounded-md text-xs font-medium border transition-colors ${
            value === v
              ? v ? 'bg-green-600 border-green-600 text-white' : 'bg-red-500 border-red-500 text-white'
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          {v ? 'Yes' : 'No'}
        </button>
      ))}
    </div>
  </div>
)

export default function Section6_Stumps({ data, onChange }: Props) {
  const addStump = () => {
    onChange({ stumps: [...data.stumps, emptyStump(data.stumps.length + 1)] })
  }

  const removeStump = (idx: number) => {
    const updated = data.stumps
      .filter((_, i) => i !== idx)
      .map((s, i) => ({ ...s, stumpId: i + 1 }))
    onChange({ stumps: updated })
  }

  const updateStump = (idx: number, field: keyof StumpEntry, value: string | boolean | null) => {
    const updated = data.stumps.map((s, i) =>
      i === idx ? { ...s, [field]: value } : s
    )
    onChange({ stumps: updated })
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 6: Stumps</h2>
        <p className="text-sm text-gray-500 mt-1">Add stump details if applicable. Optional section.</p>
      </div>

      {data.stumps.length === 0 && (
        <div className="text-center py-6 text-gray-400 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          No stumps added. Click below to add one.
        </div>
      )}

      <div className="space-y-4">
        {data.stumps.map((stump, idx) => (
          <div key={idx} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-green-700 text-sm">Stump #{stump.stumpId}</span>
              <button
                onClick={() => removeStump(idx)}
                className="text-red-500 hover:text-red-700 text-sm font-medium"
              >
                Remove
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Tree Reference #</label>
                <input
                  type="text"
                  value={stump.treeReference}
                  onChange={e => updateStump(idx, 'treeReference', e.target.value)}
                  placeholder="e.g. 1, 2"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Diameter</label>
                <input
                  type="text"
                  value={stump.diameter}
                  onChange={e => updateStump(idx, 'diameter', e.target.value)}
                  placeholder="e.g. 24 in"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <YesNo label="Surface Roots Visible" value={stump.surfaceRootsVisible} onChange={v => updateStump(idx, 'surfaceRootsVisible', v)} />
              <YesNo label="Close to Structure" value={stump.closeToStructure} onChange={v => updateStump(idx, 'closeToStructure', v)} />
            </div>
            <div className="mt-3">
              <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
              <textarea
                value={stump.notes}
                onChange={e => updateStump(idx, 'notes', e.target.value)}
                placeholder="Stump-specific observations..."
                rows={2}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              />
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addStump}
        className="w-full py-3 border-2 border-dashed border-green-400 rounded-lg text-green-700 font-medium hover:border-green-600 hover:bg-green-50 transition-colors"
      >
        + Add Stump
      </button>
    </div>
  )
}
