import jsPDF from 'jspdf'
import type { AssessmentFormData } from '../types/assessment'
import { PHOTO_TYPES } from '../types/assessment'

const PAGE_W = 210  // A4 mm (jsPDF default)
const PAGE_H = 297
const MARGIN = 15
const CONTENT_W = PAGE_W - MARGIN * 2

function addPageHeader(doc: jsPDF, title: string, pageNum: { n: number }) {
  doc.setFillColor(34, 85, 34)
  doc.rect(0, 0, PAGE_W, 12, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.text('GROVES PROPERTY SERVICES — FIELD ASSESSMENT', MARGIN, 8)
  doc.text(`Page ${pageNum.n}`, PAGE_W - MARGIN, 8, { align: 'right' })
  pageNum.n++
  doc.setTextColor(0, 0, 0)

  doc.setFontSize(13)
  doc.setFont('helvetica', 'bold')
  doc.text(title, MARGIN, 24)
  doc.setDrawColor(34, 85, 34)
  doc.line(MARGIN, 27, PAGE_W - MARGIN, 27)
  return 32  // y start after header
}

function field(doc: jsPDF, y: number, label: string, value: string, indent = 0): number {
  const x = MARGIN + indent
  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(80, 80, 80)
  doc.text(label + ':', x, y)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(0, 0, 0)
  const lines = doc.splitTextToSize(value || '—', CONTENT_W - indent - 35)
  doc.text(lines, x + 35, y)
  return y + lines.length * 5 + 3
}

function sectionHeader(doc: jsPDF, y: number, title: string): number {
  doc.setFillColor(240, 247, 240)
  doc.rect(MARGIN, y - 4, CONTENT_W, 8, 'F')
  doc.setFontSize(10)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(34, 85, 34)
  doc.text(title, MARGIN + 2, y + 1)
  doc.setTextColor(0, 0, 0)
  return y + 10
}

function checkY(doc: jsPDF, y: number, needed = 20, pageNum: { n: number }, title: string): number {
  if (y + needed > PAGE_H - 15) {
    doc.addPage()
    return addPageHeader(doc, title, pageNum)
  }
  return y
}

async function loadImage(url: string): Promise<string | null> {
  try {
    const res = await fetch(url)
    const blob = await res.blob()
    return new Promise(resolve => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(blob)
    })
  } catch {
    return null
  }
}

export async function generatePDF(data: AssessmentFormData, assessmentId: string): Promise<Blob> {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const pageNum = { n: 1 }
  const { propertyInfo: pi, clientRequestedWork: crw, treeData: td, siteAccess: sa,
    cleanup: cu, stumpData: sd, utilities: ut, materialRiskFlags: rf,
    photos, analystNotes: an, signatures: sig } = data

  const logoData = await loadImage('/groves-logo.png')

  // ── Cover Page ──────────────────────────────────────────────────────────────
  doc.setFillColor(34, 85, 34)
  doc.rect(0, 0, PAGE_W, 60, 'F')
  doc.setTextColor(255, 255, 255)
  if (logoData) {
    doc.addImage(logoData, 'PNG', PAGE_W / 2 - 30, 4, 60, 24)
  }
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('FIELD ASSESSMENT REPORT', PAGE_W / 2, logoData ? 34 : 25, { align: 'center' })
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(pi.date, PAGE_W / 2, 45, { align: 'center' })

  doc.setTextColor(0, 0, 0)
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  let y = 75
  doc.text('Client:', MARGIN, y); doc.setFont('helvetica', 'normal'); doc.text(pi.clientName, MARGIN + 30, y); y += 8
  doc.setFont('helvetica', 'bold')
  doc.text('Address:', MARGIN, y); doc.setFont('helvetica', 'normal'); doc.text(pi.address, MARGIN + 30, y); y += 8
  doc.setFont('helvetica', 'bold')
  doc.text('Analyst:', MARGIN, y); doc.setFont('helvetica', 'normal'); doc.text(pi.analystName || '—', MARGIN + 30, y); y += 8
  doc.setFont('helvetica', 'bold')
  doc.text('Job ID:', MARGIN, y); doc.setFont('helvetica', 'normal'); doc.text(pi.jobId || '—', MARGIN + 30, y); y += 8
  doc.setFont('helvetica', 'bold')
  doc.text('Assessment ID:', MARGIN, y); doc.setFont('helvetica', 'normal'); doc.text(assessmentId, MARGIN + 40, y)

  // ── Section 2: Client Work ──────────────────────────────────────────────────
  doc.addPage()
  y = addPageHeader(doc, 'Client Requested Work', pageNum)
  y = sectionHeader(doc, y, 'Section 2')
  y = field(doc, y, 'Services', crw.services.join(', ') || '—')
  y = field(doc, y, 'Client Notes', crw.notes || '—')
  y += 5

  // ── Section 3: Trees ────────────────────────────────────────────────────────
  y = checkY(doc, y, 30, pageNum, 'Tree Data')
  y = sectionHeader(doc, y, 'Section 3 — Tree Data')

  for (const tree of td.trees) {
    y = checkY(doc, y, 28, pageNum, 'Tree Data')
    doc.setFontSize(10); doc.setFont('helvetica', 'bold')
    doc.text(`Tree #${tree.treeNumber}`, MARGIN, y); y += 6
    y = field(doc, y, 'Species', tree.species, 4)
    y = field(doc, y, 'Height/DBH', tree.heightDbh, 4)
    y = field(doc, y, 'Location', tree.location, 4)
    y = field(doc, y, 'Work', tree.workRequested, 4)
    y += 3
  }
  if (td.treeNotesGeneral) y = field(doc, y, 'General Notes', td.treeNotesGeneral)

  // ── Section 4: Site Access ──────────────────────────────────────────────────
  doc.addPage()
  y = addPageHeader(doc, 'Site Access & Logistics', pageNum)
  y = sectionHeader(doc, y, 'Section 4')
  const bool = (v: boolean | null) => v === null ? '—' : v ? 'Yes' : 'No'
  y = field(doc, y, 'Driveway Access', bool(sa.drivewayAccess))
  y = field(doc, y, 'Rear Access', bool(sa.rearAccess))
  y = field(doc, y, 'Gate Present', bool(sa.gatePresent))
  if (sa.gatePresent) y = field(doc, y, 'Gate Width', sa.gateWidth, 4)
  y = field(doc, y, 'Fence Removal', bool(sa.fenceRemovalRequired))
  y = field(doc, y, 'Slope', sa.slope || '—')
  y = field(doc, y, 'Truck Position', sa.truckPosition || '—')
  y = field(doc, y, 'Notes', sa.notes || '—')
  y += 5

  // ── Section 5: Cleanup ──────────────────────────────────────────────────────
  y = checkY(doc, y, 30, pageNum, 'Cleanup & Protection')
  y = sectionHeader(doc, y, 'Section 5 — Cleanup & Protection')
  y = field(doc, y, 'Cleanup Options', cu.options.join(', ') || '—')
  const protArr = []
  if (cu.surfaceProtection.turfProtection.selected) protArr.push('Turf')
  if (cu.surfaceProtection.drivewayProtection) protArr.push('Driveway')
  if (cu.surfaceProtection.otherProtection.selected) protArr.push(cu.surfaceProtection.otherProtection.customDescription || 'Other')
  y = field(doc, y, 'Surface Protection', protArr.join(', ') || '—')
  if (cu.surfaceProtection.turfProtection.selected && cu.surfaceProtection.turfProtection.recoveryNotes)
    y = field(doc, y, 'Turf Recovery', cu.surfaceProtection.turfProtection.recoveryNotes, 4)
  y = field(doc, y, 'Notes', cu.notes || '—')
  y += 5

  // ── Section 6: Stumps ───────────────────────────────────────────────────────
  y = checkY(doc, y, 30, pageNum, 'Stumps')
  y = sectionHeader(doc, y, 'Section 6 — Stumps')
  if (sd.stumps.length === 0) {
    doc.setFontSize(9); doc.setFont('helvetica', 'italic'); doc.setTextColor(120, 120, 120)
    doc.text('No stumps recorded.', MARGIN, y); y += 8
    doc.setTextColor(0, 0, 0)
  }
  for (const stump of sd.stumps) {
    y = checkY(doc, y, 25, pageNum, 'Stumps')
    doc.setFontSize(10); doc.setFont('helvetica', 'bold')
    doc.text(`Stump #${stump.stumpId}`, MARGIN, y); y += 6
    y = field(doc, y, 'Tree Ref', stump.treeReference || '—', 4)
    y = field(doc, y, 'Diameter', stump.diameter, 4)
    y = field(doc, y, 'Surface Roots', bool(stump.surfaceRootsVisible), 4)
    y = field(doc, y, 'Near Structure', bool(stump.closeToStructure), 4)
    y += 3
  }

  // ── Section 7: Utilities ────────────────────────────────────────────────────
  doc.addPage()
  y = addPageHeader(doc, 'Utilities', pageNum)
  y = sectionHeader(doc, y, 'Section 7')
  const pubList = [
    ut.publicUtilities.meter && 'Meter',
    ut.publicUtilities.pedestal && 'Pedestal',
    ut.publicUtilities.overheadLine && 'Overhead Line',
  ].filter(Boolean).join(', ')
  const privList = [
    ut.privateUtilities.irrigationHeads && 'Irrigation Heads',
    ut.privateUtilities.septicLid && 'Septic Lid',
    ut.privateUtilities.drainField && 'Drain Field',
    ut.privateUtilities.propaneTank && 'Propane Tank',
    ut.privateUtilities.landscapeLighting && 'Landscape Lighting',
  ].filter(Boolean).join(', ')
  y = field(doc, y, 'Public Utilities', pubList || 'None')
  y = field(doc, y, 'Ground Disturbance', bool(ut.groundDisturbanceRequired))
  y = field(doc, y, 'Private Utilities', privList || 'None')
  y = field(doc, y, 'Escalation Required', ut.escalationRequired ? 'YES' : 'No')
  if (ut.escalationRequired) {
    doc.setTextColor(200, 50, 0)
    y = field(doc, y, 'Escalation Explanation', ut.escalationExplanation, 4)
    doc.setTextColor(0, 0, 0)
  }
  y += 5

  // ── Section 8: Risk Flags ───────────────────────────────────────────────────
  y = checkY(doc, y, 30, pageNum, 'Material Risk Flags')
  y = sectionHeader(doc, y, 'Section 8 — Material Risk Flags')
  const allFlags = [...rf.flags, ...(rf.other.selected && rf.other.description ? [rf.other.description] : [])]
  y = field(doc, y, 'Risk Flags', allFlags.join(', ') || 'None')
  y = field(doc, y, 'Risk Notes', rf.notes || '—')

  // ── Section 9: Photos ───────────────────────────────────────────────────────
  doc.addPage()
  y = addPageHeader(doc, 'Site Photos', pageNum)
  y = sectionHeader(doc, y, 'Section 9')

  for (const type of PHOTO_TYPES) {
    const typePhotos = photos.filter(p => p.type === type)
    if (typePhotos.length === 0) continue

    y = checkY(doc, y, 15, pageNum, 'Site Photos')
    doc.setFontSize(10); doc.setFont('helvetica', 'bold'); doc.setTextColor(34, 85, 34)
    doc.text(type, MARGIN, y); y += 6
    doc.setTextColor(0, 0, 0)

    const photoW = (CONTENT_W - 5) / 2
    const photoH = photoW * 0.65

    for (let i = 0; i < typePhotos.length; i += 2) {
      y = checkY(doc, y, photoH + 12, pageNum, 'Site Photos')
      for (let j = 0; j < 2; j++) {
        const photo = typePhotos[i + j]
        if (!photo) continue
        const x = MARGIN + j * (photoW + 5)
        try {
          const imgData = await loadImage(photo.supabaseUrl || photo.localPreview || '')
          if (imgData) {
            doc.addImage(imgData, 'JPEG', x, y, photoW, photoH)
          }
        } catch { /* skip */ }
        if (photo.annotation) {
          doc.setFontSize(7); doc.setFont('helvetica', 'italic')
          doc.text(photo.annotation.substring(0, 50), x, y + photoH + 3)
        }
      }
      y += photoH + 8
    }
    y += 4
  }

  // ── Section 10: Analyst Notes ───────────────────────────────────────────────
  doc.addPage()
  y = addPageHeader(doc, 'Analyst Notes', pageNum)
  y = sectionHeader(doc, y, 'Section 10')
  doc.setFontSize(9); doc.setFont('helvetica', 'normal')
  const noteLines = doc.splitTextToSize(an.text || '—', CONTENT_W)
  doc.text(noteLines, MARGIN, y)
  y += noteLines.length * 5 + 10

  // ── Section 11: Signatures ──────────────────────────────────────────────────
  y = checkY(doc, y, 80, pageNum, 'Signatures')
  y = sectionHeader(doc, y, 'Section 11 — Signatures')

  // Client
  doc.setFontSize(10); doc.setFont('helvetica', 'bold')
  doc.text('Client Acknowledgement', MARGIN, y); y += 6
  doc.setFontSize(8); doc.setFont('helvetica', 'italic'); doc.setTextColor(80, 80, 80)
  doc.text('"This confirms the Analyst documented the trees and work discussed. This acknowledgement does not approve work or pricing."', MARGIN, y, { maxWidth: CONTENT_W })
  y += 10; doc.setTextColor(0, 0, 0)

  doc.setFontSize(9); doc.setFont('helvetica', 'normal')
  doc.text(`Name: ${sig.clientAcknowledgement.clientName || '—'}`, MARGIN, y)
  doc.text(`Date: ${sig.clientAcknowledgement.date || '—'}`, MARGIN + 80, y); y += 6

  if (sig.clientAcknowledgement.signatureDataUrl) {
    doc.addImage(sig.clientAcknowledgement.signatureDataUrl, 'PNG', MARGIN, y, 70, 20)
    y += 25
  } else {
    doc.rect(MARGIN, y, 70, 20); y += 25
  }

  y += 5
  // Analyst
  doc.setFontSize(10); doc.setFont('helvetica', 'bold')
  doc.text('Analyst Certification', MARGIN, y); y += 6
  doc.setFontSize(8); doc.setFont('helvetica', 'italic'); doc.setTextColor(80, 80, 80)
  doc.text('"I confirm that this assessment reflects visible conditions only at the time of inspection."', MARGIN, y, { maxWidth: CONTENT_W })
  y += 10; doc.setTextColor(0, 0, 0)

  doc.setFontSize(9); doc.setFont('helvetica', 'normal')
  doc.text(`Name: ${sig.analystCertification.analystName || '—'}`, MARGIN, y)
  doc.text(`Date: ${sig.analystCertification.date || '—'}`, MARGIN + 80, y); y += 6

  if (sig.analystCertification.signatureDataUrl) {
    doc.addImage(sig.analystCertification.signatureDataUrl, 'PNG', MARGIN, y, 70, 20)
  } else {
    doc.rect(MARGIN, y, 70, 20)
  }

  return doc.output('blob')
}
