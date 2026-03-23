import { useState } from 'react'
import { useFormState } from '../hooks/useFormState'
import ProgressIndicator from './ProgressIndicator'
import SectionNavigation from './SectionNavigation'
import Section1_PropertyInfo from './Section1_PropertyInfo'
import Section2_ClientWork from './Section2_ClientWork'
import Section3_TreeData from './Section3_TreeData'
import Section4_SiteAccess from './Section4_SiteAccess'
import Section5_Cleanup from './Section5_Cleanup'
import Section6_Stumps from './Section6_Stumps'
import Section7_Utilities from './Section7_Utilities'
import Section8_RiskFlags from './Section8_RiskFlags'
import Section9_Photos from './Section9_Photos'
import Section10_AnalystNotes from './Section10_AnalystNotes'
import Section11_Signatures from './Section11_Signatures'
import { generatePDF } from '../utils/pdfGenerator'
import { supabase } from '../lib/supabase'
import { PHOTO_TYPES } from '../types/assessment'

interface Props {
  onViewHistory: () => void
}

function validate(formData: ReturnType<typeof useFormState>['formData']): string[] {
  const errors: string[] = []
  if (!formData.propertyInfo.clientName.trim()) errors.push('Client Name is required (Section 1)')
  if (!formData.propertyInfo.address.trim()) errors.push('Address is required (Section 1)')
  if (formData.treeData.trees.length === 0) errors.push('At least 1 tree required (Section 3)')
  if (formData.utilities.escalationRequired && !formData.utilities.escalationExplanation.trim())
    errors.push('Escalation explanation required (Section 7)')
  if (formData.analystNotes.flaggedKeywords.length > 0)
    errors.push('Remove pricing/warranty language from Analyst Notes (Section 10)')
  for (const type of PHOTO_TYPES) {
    if (!formData.photos.some(p => p.type === type))
      errors.push(`Missing photo type: "${type}" (Section 9)`)
  }
  if (!formData.signatures.clientAcknowledgement.signatureDataUrl)
    errors.push('Client signature required (Section 11)')
  if (!formData.signatures.analystCertification.signatureDataUrl)
    errors.push('Analyst signature required (Section 11)')
  return errors
}

export default function FormWizard({ onViewHistory }: Props) {
  const state = useFormState()
  const { formData, currentSection, assessmentId, goToSection } = state
  const [submitting, setSubmitting] = useState(false)
  const [submitErrors, setSubmitErrors] = useState<string[]>([])
  const [success, setSuccess] = useState(false)

  const handleSubmit = async () => {
    const errors = validate(formData)
    if (errors.length > 0) {
      setSubmitErrors(errors)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setSubmitErrors([])
    setSubmitting(true)

    try {
      // Generate PDF
      const pdfBlob = await generatePDF(formData, assessmentId)
      const pdfFileName = `assessment_${assessmentId}.pdf`

      // Upload PDF to Supabase
      const { error: uploadErr } = await supabase.storage
        .from('supreme-arbor-documents')
        .upload(`${assessmentId}/${pdfFileName}`, pdfBlob, { contentType: 'application/pdf' })

      let pdfUrl = ''
      if (!uploadErr) {
        const { data } = supabase.storage.from('supreme-arbor-documents').getPublicUrl(`${assessmentId}/${pdfFileName}`)
        pdfUrl = data.publicUrl
      }

      // Auto-download PDF
      const url = URL.createObjectURL(pdfBlob)
      const a = document.createElement('a')
      const safeName = formData.propertyInfo.clientName.replace(/[^a-z0-9]/gi, '_')
      a.href = url
      a.download = `Supreme_Arbor_Assessment_${safeName}_${formData.propertyInfo.date}.pdf`
      a.click()
      URL.revokeObjectURL(url)

      const { pi, crw, td, sa, cu, sd, ut, rf, an, sig } = {
        pi: formData.propertyInfo, crw: formData.clientRequestedWork,
        td: formData.treeData, sa: formData.siteAccess, cu: formData.cleanup,
        sd: formData.stumpData, ut: formData.utilities, rf: formData.materialRiskFlags,
        an: formData.analystNotes, sig: formData.signatures,
      }

      // Save to Supabase assessments table
      const { error: insertErr } = await supabase.from('assessments').insert({
        id: assessmentId,
        jobId: pi.jobId || null,
        clientName: pi.clientName,
        address: pi.address,
        assessmentDate: pi.date,
        analystName: pi.analystName,
        clientRequestedServices: crw.services,
        clientRequestedNotes: crw.notes,
        treeCount: td.trees.length,
        treeData: td.trees,
        treeNotesGeneral: td.treeNotesGeneral,
        siteAccessData: sa,
        cleanupData: cu,
        stumpData: sd.stumps,
        utilitiesData: ut,
        escalationRequired: ut.escalationRequired,
        escalationExplanation: ut.escalationExplanation,
        riskFlagsData: rf,
        analystNotes: an.text,
        clientSignatureUrl: sig.clientAcknowledgement.supabaseUrl,
        clientName_sig: sig.clientAcknowledgement.clientName,
        clientSignatureDate: sig.clientAcknowledgement.date,
        analystSignatureUrl: sig.analystCertification.supabaseUrl,
        analystName_sig: sig.analystCertification.analystName,
        analystSignatureDate: sig.analystCertification.date,
        pdfUrl,
        photoCount: formData.photos.length,
        status: 'completed',
      })
      if (insertErr) throw new Error(`Failed to save assessment: ${insertErr.message}`)

      setSuccess(true)
    } catch (err) {
      console.error(err)
      setSubmitErrors([err instanceof Error ? err.message : 'An error occurred. Please try again.'])
    } finally {
      setSubmitting(false)
    }
  }

  const canSubmit =
    !!formData.signatures.clientAcknowledgement.signatureDataUrl &&
    !!formData.signatures.analystCertification.signatureDataUrl &&
    formData.analystNotes.flaggedKeywords.length === 0

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 max-w-md w-full text-center space-y-4">
          <div className="text-5xl">✅</div>
          <h2 className="text-xl font-bold text-gray-900">Assessment Complete!</h2>
          <p className="text-gray-600 text-sm">Your PDF has been generated and downloaded. The assessment is saved to history.</p>
          <div className="flex flex-col gap-2 pt-2">
            <button onClick={onViewHistory} className="w-full py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700">
              View History
            </button>
            <button onClick={() => window.location.reload()} className="w-full py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50">
              New Assessment
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <div className="bg-green-700 text-white px-4 py-3 flex items-center justify-between">
        <h1 className="font-bold text-base">Supreme Arbor Assessment</h1>
        <button onClick={onViewHistory} className="text-green-200 hover:text-white text-sm">History</button>
      </div>

      <ProgressIndicator current={currentSection} total={11} />

      {submitErrors.length > 0 && (
        <div className="max-w-3xl mx-auto w-full px-4 pt-4">
          <div className="bg-red-50 border border-red-300 rounded-lg p-3">
            <p className="text-sm font-semibold text-red-700 mb-1">Please fix the following before submitting:</p>
            <ul className="space-y-0.5">
              {submitErrors.map((e, i) => <li key={i} className="text-sm text-red-600">• {e}</li>)}
            </ul>
          </div>
        </div>
      )}

      <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-6">
        {currentSection === 1 && <Section1_PropertyInfo data={formData.propertyInfo} onChange={state.updatePropertyInfo} />}
        {currentSection === 2 && <Section2_ClientWork data={formData.clientRequestedWork} onChange={state.updateClientWork} />}
        {currentSection === 3 && <Section3_TreeData data={formData.treeData} onChange={state.updateTreeData} />}
        {currentSection === 4 && <Section4_SiteAccess data={formData.siteAccess} onChange={state.updateSiteAccess} />}
        {currentSection === 5 && <Section5_Cleanup data={formData.cleanup} onChange={state.updateCleanup} />}
        {currentSection === 6 && <Section6_Stumps data={formData.stumpData} onChange={state.updateStumpData} />}
        {currentSection === 7 && <Section7_Utilities data={formData.utilities} onChange={state.updateUtilities} />}
        {currentSection === 8 && <Section8_RiskFlags data={formData.materialRiskFlags} onChange={state.updateRiskFlags} />}
        {currentSection === 9 && (
          <Section9_Photos
            photos={formData.photos}
            assessmentId={assessmentId}
            onAdd={state.addPhoto}
            onRemove={state.removePhoto}
            onUpdate={state.updatePhoto}
          />
        )}
        {currentSection === 10 && <Section10_AnalystNotes data={formData.analystNotes} onChange={state.updateAnalystNotes} />}
        {currentSection === 11 && <Section11_Signatures data={formData.signatures} onChange={state.updateSignatures} />}
      </div>

      <SectionNavigation
        current={currentSection}
        total={11}
        onPrev={() => goToSection(currentSection - 1)}
        onNext={() => goToSection(currentSection + 1)}
        canSubmit={canSubmit}
        onSubmit={handleSubmit}
        submitting={submitting}
      />
    </div>
  )
}
