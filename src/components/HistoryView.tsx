import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

interface Assessment {
  id: string
  jobId: string | null
  clientName: string
  address: string
  assessmentDate: string
  status: string
  escalationRequired: boolean
  pdfUrl: string | null
}

interface Props {
  onBack: () => void
}

export default function HistoryView({ onBack }: Props) {
  const [assessments, setAssessments] = useState<Assessment[]>([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [escalationFilter, setEscalationFilter] = useState<'all' | 'escalated'>('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  const fetchAssessments = async () => {
    setLoading(true)
    setFetchError(null)
    let query = supabase
      .from('assessments')
      .select('id, jobId, clientName, address, assessmentDate, status, escalationRequired, pdfUrl')
      .order('assessmentDate', { ascending: false })
      .limit(50)

    if (search) {
      query = query.or(`clientName.ilike.%${search}%,address.ilike.%${search}%`)
    }
    if (escalationFilter === 'escalated') {
      query = query.eq('escalationRequired', true)
    }
    if (dateFrom) query = query.gte('assessmentDate', dateFrom)
    if (dateTo) query = query.lte('assessmentDate', dateTo)

    const { data, error } = await query
    if (error) {
      setFetchError(error.message)
    } else {
      setAssessments(data as Assessment[])
    }
    setLoading(false)
  }

  useEffect(() => { fetchAssessments() }, [search, escalationFilter, dateFrom, dateTo])

  const deleteAssessment = async (id: string) => {
    if (!confirm('Archive this assessment?')) return
    await supabase.from('assessments').update({ status: 'archived' }).eq('id', id)
    fetchAssessments()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button onClick={onBack} className="text-green-700 font-medium text-sm">← Back</button>
        <h1 className="text-lg font-bold text-gray-900">Assessment History</h1>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-4 space-y-4">
        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by client name or address..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <div className="flex gap-2 flex-wrap">
            <div className="flex gap-2 items-center">
              <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm" />
              <span className="text-gray-400 text-sm">to</span>
              <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="border border-gray-300 rounded-lg px-2 py-1.5 text-sm" />
            </div>
            <button
              onClick={() => setEscalationFilter(f => f === 'all' ? 'escalated' : 'all')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                escalationFilter === 'escalated'
                  ? 'bg-orange-500 border-orange-500 text-white'
                  : 'bg-white border-gray-300 text-gray-700'
              }`}
            >
              {escalationFilter === 'escalated' ? '🔶 Escalated Only' : 'Show All'}
            </button>
          </div>
        </div>

        {/* Results */}
        {fetchError ? (
          <div className="text-center py-10 text-red-500 text-sm">Error loading assessments: {fetchError}</div>
        ) : loading ? (
          <div className="text-center py-10 text-gray-400">Loading...</div>
        ) : assessments.length === 0 ? (
          <div className="text-center py-10 text-gray-400">No assessments found.</div>
        ) : (
          <div className="space-y-3">
            {assessments.map(a => (
              <div key={a.id} className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900">{a.clientName}</p>
                      {a.escalationRequired && (
                        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">Escalated</span>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        a.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}>{a.status}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-0.5">{a.address}</p>
                    <p className="text-xs text-gray-400 mt-1">{a.assessmentDate} {a.jobId ? `· Job: ${a.jobId}` : ''}</p>
                  </div>
                  <div className="flex flex-col gap-1.5 ml-3">
                    {a.pdfUrl && (
                      <a
                        href={a.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-green-600 text-white text-xs rounded-lg font-medium hover:bg-green-700 text-center"
                      >
                        Download PDF
                      </a>
                    )}
                    <button
                      onClick={() => deleteAssessment(a.id)}
                      className="px-3 py-1.5 border border-gray-200 text-gray-500 text-xs rounded-lg hover:bg-gray-50 text-center"
                    >
                      Archive
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
