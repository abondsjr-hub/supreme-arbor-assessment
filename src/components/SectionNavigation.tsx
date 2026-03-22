interface Props {
  current: number
  total: number
  onPrev: () => void
  onNext: () => void
  canSubmit?: boolean
  onSubmit?: () => void
  submitting?: boolean
}

export default function SectionNavigation({ current, total, onPrev, onNext, canSubmit, onSubmit, submitting }: Props) {
  const isLast = current === total

  return (
    <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-3 mt-6">
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
        <button
          onClick={onPrev}
          disabled={current === 1}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors min-w-[48px] min-h-[48px]"
        >
          ← Previous
        </button>

        {isLast ? (
          <button
            onClick={onSubmit}
            disabled={!canSubmit || submitting}
            className="flex-1 px-4 py-2.5 rounded-lg bg-green-600 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-green-700 transition-colors min-h-[48px]"
          >
            {submitting ? 'Generating PDF...' : 'Submit & Generate PDF'}
          </button>
        ) : (
          <button
            onClick={onNext}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition-colors min-h-[48px]"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  )
}
