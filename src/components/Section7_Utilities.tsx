import type { Utilities } from '../types/assessment'

interface Props {
  data: Utilities
  onChange: (data: Partial<Utilities>) => void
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

export default function Section7_Utilities({ data, onChange }: Props) {
  const pub = data.publicUtilities
  const priv = data.privateUtilities

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 7: Utilities</h2>
        <p className="text-sm text-gray-500 mt-1">Document all visible utility indicators. Flag escalations.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Visible Public Utilities</label>
        <div className="space-y-2">
          {[
            { key: 'meter', label: 'Meter' },
            { key: 'pedestal', label: 'Pedestal' },
            { key: 'overheadLine', label: 'Overhead line' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={pub[key as keyof typeof pub]}
                onChange={e => onChange({ publicUtilities: { ...pub, [key]: e.target.checked } })}
                className="w-4 h-4 text-green-600 rounded"
              />
              <span className="text-sm text-gray-800">{label}</span>
            </label>
          ))}
        </div>
      </div>

      <YesNo
        label="Ground Disturbance Required"
        value={data.groundDisturbanceRequired}
        onChange={v => onChange({ groundDisturbanceRequired: v })}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Private Utility Indicators</label>
        <div className="space-y-2">
          {[
            { key: 'irrigationHeads', label: 'Irrigation heads' },
            { key: 'septicLid', label: 'Septic lid' },
            { key: 'drainField', label: 'Drain field' },
            { key: 'propaneTank', label: 'Propane tank' },
            { key: 'landscapeLighting', label: 'Landscape lighting' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="checkbox"
                checked={priv[key as keyof typeof priv]}
                onChange={e => onChange({ privateUtilities: { ...priv, [key]: e.target.checked } })}
                className="w-4 h-4 text-green-600 rounded"
              />
              <span className="text-sm text-gray-800">{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={data.escalationRequired}
            onChange={e => onChange({ escalationRequired: e.target.checked })}
            className="w-5 h-5 text-orange-500 rounded"
          />
          <span className="font-semibold text-orange-800">Escalation Required</span>
        </label>
        {data.escalationRequired && (
          <div className="mt-3">
            <label className="block text-sm font-medium text-orange-800 mb-1">
              Explain the escalation <span className="text-red-600">*</span>
            </label>
            <textarea
              value={data.escalationExplanation}
              onChange={e => onChange({ escalationExplanation: e.target.value })}
              placeholder="Describe what requires escalation and why..."
              rows={4}
              className="w-full border border-orange-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none bg-white"
            />
            {!data.escalationExplanation.trim() && (
              <p className="text-xs text-red-600 mt-1">Explanation required when escalation is flagged.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
