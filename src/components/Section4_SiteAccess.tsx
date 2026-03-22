import type { SiteAccess } from '../types/assessment'

interface Props {
  data: SiteAccess
  onChange: (data: Partial<SiteAccess>) => void
}

const YesNo = ({ label, value, onChange }: { label: string; value: boolean | null; onChange: (v: boolean) => void }) => (
  <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
    <span className="text-sm text-gray-800">{label}</span>
    <div className="flex gap-2">
      {[true, false].map(v => (
        <button
          key={String(v)}
          onClick={() => onChange(v)}
          className={`px-4 py-1.5 rounded-md text-sm font-medium border transition-colors ${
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

export default function Section4_SiteAccess({ data, onChange }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 4: Site Access & Logistics</h2>
        <p className="text-sm text-gray-500 mt-1">Document access conditions and equipment positioning.</p>
      </div>

      <div className="space-y-2">
        <YesNo label="Driveway Access" value={data.drivewayAccess} onChange={v => onChange({ drivewayAccess: v })} />
        <YesNo label="Rear Access" value={data.rearAccess} onChange={v => onChange({ rearAccess: v })} />
        <YesNo label="Gate Present" value={data.gatePresent} onChange={v => onChange({ gatePresent: v })} />
        {data.gatePresent === true && (
          <div className="ml-4 pl-4 border-l-2 border-green-400">
            <label className="block text-sm font-medium text-gray-700 mb-1">Gate Width</label>
            <input
              type="text"
              value={data.gateWidth}
              onChange={e => onChange({ gateWidth: e.target.value })}
              placeholder="e.g. 6 ft"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        )}
        <YesNo label="Fence Removal Required" value={data.fenceRemovalRequired} onChange={v => onChange({ fenceRemovalRequired: v })} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Slope</label>
        <div className="flex gap-2">
          {['Flat', 'Moderate', 'Steep'].map(opt => (
            <button
              key={opt}
              onClick={() => onChange({ slope: opt })}
              className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors ${
                data.slope === opt
                  ? 'bg-green-600 border-green-600 text-white'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Truck Position</label>
        <div className="flex flex-col gap-2">
          {['Direct', 'Extended carry', 'Crane likely'].map(opt => (
            <button
              key={opt}
              onClick={() => onChange({ truckPosition: opt })}
              className={`w-full py-2.5 rounded-lg border text-sm font-medium text-left px-4 transition-colors ${
                data.truckPosition === opt
                  ? 'bg-green-600 border-green-600 text-white'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea
          value={data.notes}
          onChange={e => onChange({ notes: e.target.value })}
          placeholder="Dropzone assessment, obstacles (pool, shed, landscaping)..."
          rows={4}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
      </div>
    </div>
  )
}
