import { useRef } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import type { Signatures } from '../types/assessment'

interface Props {
  data: Signatures
  onChange: (data: Partial<Signatures>) => void
}

const today = new Date().toISOString().split('T')[0]

export default function Section11_Signatures({ data, onChange }: Props) {
  const clientSigRef = useRef<SignatureCanvas>(null)
  const analystSigRef = useRef<SignatureCanvas>(null)

  const captureClientSig = () => {
    if (!clientSigRef.current || clientSigRef.current.isEmpty()) return
    const dataUrl = clientSigRef.current.toDataURL('image/png')
    onChange({
      clientAcknowledgement: {
        ...data.clientAcknowledgement,
        signatureDataUrl: dataUrl,
        timestamp: new Date().toISOString(),
      },
    })
  }

  const clearClientSig = () => {
    clientSigRef.current?.clear()
    onChange({
      clientAcknowledgement: {
        ...data.clientAcknowledgement,
        signatureDataUrl: '',
        timestamp: '',
      },
    })
  }

  const captureAnalystSig = () => {
    if (!analystSigRef.current || analystSigRef.current.isEmpty()) return
    const dataUrl = analystSigRef.current.toDataURL('image/png')
    onChange({
      analystCertification: {
        ...data.analystCertification,
        signatureDataUrl: dataUrl,
        timestamp: new Date().toISOString(),
      },
    })
  }

  const clearAnalystSig = () => {
    analystSigRef.current?.clear()
    onChange({
      analystCertification: {
        ...data.analystCertification,
        signatureDataUrl: '',
        timestamp: '',
      },
    })
  }

  const clientSigned = !!data.clientAcknowledgement.signatureDataUrl
  const analystSigned = !!data.analystCertification.signatureDataUrl

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Section 11: Signatures</h2>
        <p className="text-sm text-gray-500 mt-1">Both signatures required before submission.</p>
      </div>

      {/* Client Signature */}
      <div className="border border-gray-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">11a — Client Acknowledgement</h3>
          {clientSigned && <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">✓ Signed</span>}
        </div>
        <p className="text-xs text-gray-500 italic border-l-2 border-gray-300 pl-3">
          "This confirms the Analyst documented the trees and work discussed during the site visit. This acknowledgement does not approve work or pricing."
        </p>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Client Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.clientAcknowledgement.clientName}
            onChange={e => onChange({ clientAcknowledgement: { ...data.clientAcknowledgement, clientName: e.target.value } })}
            placeholder="Client's full name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Client Signature</label>
          {clientSigned ? (
            <div className="space-y-2">
              <img src={data.clientAcknowledgement.signatureDataUrl} alt="Client signature" className="border border-gray-200 rounded-lg w-full h-24 object-contain bg-white" />
              <button onClick={clearClientSig} className="text-sm text-red-500 hover:text-red-700 font-medium">Clear & Redo</button>
            </div>
          ) : (
            <div className="space-y-2">
              <SignatureCanvas
                ref={clientSigRef}
                canvasProps={{ className: 'signature-canvas w-full', style: { width: '100%', height: 120 } }}
                backgroundColor="white"
              />
              <div className="flex gap-2">
                <button onClick={clearClientSig} className="flex-1 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Clear</button>
                <button onClick={captureClientSig} className="flex-1 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">Confirm Signature</button>
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            value={data.clientAcknowledgement.date || today}
            onChange={e => onChange({ clientAcknowledgement: { ...data.clientAcknowledgement, date: e.target.value } })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Analyst Signature */}
      <div className="border border-gray-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">11b — Analyst Certification</h3>
          {analystSigned && <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">✓ Signed</span>}
        </div>
        <p className="text-xs text-gray-500 italic border-l-2 border-gray-300 pl-3">
          "I confirm that this assessment reflects visible conditions only at the time of inspection."
        </p>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Analyst Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={data.analystCertification.analystName}
            onChange={e => onChange({ analystCertification: { ...data.analystCertification, analystName: e.target.value } })}
            placeholder="Analyst's full name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Analyst Signature</label>
          {analystSigned ? (
            <div className="space-y-2">
              <img src={data.analystCertification.signatureDataUrl} alt="Analyst signature" className="border border-gray-200 rounded-lg w-full h-24 object-contain bg-white" />
              <button onClick={clearAnalystSig} className="text-sm text-red-500 hover:text-red-700 font-medium">Clear & Redo</button>
            </div>
          ) : (
            <div className="space-y-2">
              <SignatureCanvas
                ref={analystSigRef}
                canvasProps={{ className: 'signature-canvas w-full', style: { width: '100%', height: 120 } }}
                backgroundColor="white"
              />
              <div className="flex gap-2">
                <button onClick={clearAnalystSig} className="flex-1 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Clear</button>
                <button onClick={captureAnalystSig} className="flex-1 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">Confirm Signature</button>
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            value={data.analystCertification.date || today}
            onChange={e => onChange({ analystCertification: { ...data.analystCertification, date: e.target.value } })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {(!clientSigned || !analystSigned) && (
        <div className="bg-amber-50 border border-amber-300 rounded-lg p-3">
          <p className="text-sm text-amber-800 font-medium">
            {!clientSigned && !analystSigned
              ? 'Both signatures required before submission.'
              : !clientSigned
              ? 'Client signature required.'
              : 'Analyst signature required.'}
          </p>
        </div>
      )}
    </div>
  )
}
