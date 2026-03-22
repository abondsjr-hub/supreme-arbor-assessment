import type { PropertyInfo } from '../types/assessment'

interface Props {
  data: PropertyInfo
  onChange: (data: Partial<PropertyInfo>) => void
}

export default function Section1_PropertyInfo({ data, onChange }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 1: Property Information</h2>
        <p className="text-sm text-gray-500 mt-1">Fill in all job details. Client Name and Address are required.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Job ID <span className="text-gray-400">(optional)</span>
        </label>
        <input
          type="text"
          value={data.jobId}
          onChange={e => onChange({ jobId: e.target.value })}
          placeholder="e.g. SA-2026-045"
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Client Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.clientName}
          onChange={e => onChange({ clientName: e.target.value })}
          placeholder="Full client name"
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Property Address <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={data.address}
          onChange={e => onChange({ address: e.target.value })}
          placeholder="123 Main St, City, State ZIP"
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Assessment Date</label>
          <input
            type="date"
            value={data.date}
            onChange={e => onChange({ date: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Analyst Name</label>
          <input
            type="text"
            value={data.analystName}
            onChange={e => onChange({ analystName: e.target.value })}
            placeholder="Your name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>
    </div>
  )
}
