'use client'

import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import * as XLSX from 'xlsx'

const supabaseUrl = 'https://ejdewrkkadndjlspmhyj.supabase.co'
const supabaseAnonKey = 'sb_publishable_mcnw0osdruKLepukigC4Zw_JwEojZh7'
const R2_RVG_BASE_URL = 'https://rvg.drsakib.com'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

const TEXT = {
  bn: {
    backHome: 'হোম পেজে ফিরুন',
    portalLabel: 'ডিজিটাল প্রেসক্রিপশন পোর্টাল',
    toggleBtn: 'English',
    title: 'প্রেসক্রিপশন, পেমেন্ট রিসিপ্ট ও এক্স-রে',
    subtitle:
      'আপনার চিকিৎসা সংক্রান্ত প্রেসক্রিপশন, পেমেন্ট রিসিপ্ট ও এক্স-রে পেতে চেম্বারে রেজিস্ট্রিকৃত মোবাইল নম্বর দিয়ে সার্চ করুন।',
    phonePlaceholder: 'মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)',
    searchBtn: 'খুঁজুন',
    searching: 'খোঁজা হচ্ছে...',
    invalidPhone: 'অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন।',
    searchErrorPrefix: 'তথ্য খুঁজতে সমস্যা হয়েছে:',
    networkError: 'নেটওয়ার্ক বা সার্ভার ত্রুটি হয়েছে।',
    noRecords: 'এই মোবাইল নম্বরের বিপরীতে কোনো রেকর্ড পাওয়া যায়নি।',
    defaultPatientName: 'রোগীর রেকর্ড',
    mobileLabel: 'মোবাইল',
    dateLabel: 'তারিখ',
    downloadSingle: 'প্রেশক্রিপশন',
    downloadMultiPrefix: 'প্রেশক্রিপশন',
    downloadMultiSuffix: '',
    downloadPaymentBtn: 'পেমেন্ট রিসিপ্ট',
    generatingPayment: 'তৈরি হচ্ছে...',
    xrayBtn: 'এক্স-রে',
    xrayHideBtn: 'এক্স-রে',
    xrayLoading: 'এক্স-রে (RVG) ফাইল খোঁজা হচ্ছে...',
    xrayEmpty: 'এই মোবাইল নম্বরের কোনো এক্স-রে (RVG) ফাইল পাওয়া যায়নি।',
    xrayError: 'এক্স-রে লিস্ট লোড করতে সমস্যা হয়েছে।',
    xrayFoundPrefix: 'মোট',
    xrayFoundSuffix: 'টি এক্স-রে পাওয়া গেছে',
    xrayItemLabel: 'এক্স-রে',
    xrayDownloadBtn: 'ডাউনলোড',
    xrayDownloading: 'ডাউনলোড হচ্ছে...',
    noPdfBadge: 'কোনো PDF নেই',
    downloadAlert: 'ডাউনলোড করতে সমস্যা হয়েছে।'
  },
  en: {
    backHome: 'Back to Home',
    portalLabel: 'Digital Prescription Portal',
    toggleBtn: 'বাংলা',
    title: 'Prescription, Payment Receipt & X-Ray',
    subtitle:
      'Search with the mobile number registered at the chamber to access your prescription, payment receipt, and X-ray.',
    phonePlaceholder: 'Enter mobile number (e.g. 017XXXXXXXX)',
    searchBtn: 'Search',
    searching: 'Searching...',
    invalidPhone: 'Please enter a valid 11-digit mobile number.',
    searchErrorPrefix: 'Failed to fetch records:',
    networkError: 'Network or server error occurred.',
    noRecords: 'No records found for this mobile number.',
    defaultPatientName: 'Patient Record',
    mobileLabel: 'Mobile',
    dateLabel: 'Date',
    downloadSingle: 'Prescription',
    downloadMultiPrefix: 'Prescription',
    downloadMultiSuffix: '',
    downloadPaymentBtn: 'Payment Receipt',
    generatingPayment: 'Generating...',
    xrayBtn: 'X-Ray',
    xrayHideBtn: 'X-Ray',
    xrayLoading: 'Loading X-ray (RVG) files...',
    xrayEmpty: 'No X-ray (RVG) files found for this mobile number.',
    xrayError: 'Failed to load X-ray list.',
    xrayFoundPrefix: 'Found',
    xrayFoundSuffix: 'X-ray file(s)',
    xrayItemLabel: 'X-Ray',
    xrayDownloadBtn: 'Download',
    xrayDownloading: 'Downloading...',
    noPdfBadge: 'No PDF available',
    downloadAlert: 'Failed to download file.'
  }
}

function normalizePhoneFolder(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '')
  if (digits.startsWith('880') && digits.length === 13) {
    return '0' + digits.slice(3)
  }
  if (digits.length === 10 && digits.startsWith('1')) {
    return '0' + digits
  }
  return digits
}

function getFileMeta(entry, url = '') {
  const cleanUrl = (url || '').split('?')[0].toLowerCase()
  const nameOrPath =
    typeof entry === 'object' && entry !== null
      ? `${entry.name || ''} ${entry.file_name || ''} ${entry.path || ''} ${entry.file_path || ''}`.toLowerCase()
      : ''
  const mimeOrType =
    typeof entry === 'object' && entry !== null
      ? `${entry.type || ''} ${entry.mime_type || ''} ${entry.contentType || ''}`.toLowerCase()
      : ''

  return { cleanUrl, nameOrPath, mimeOrType }
}

function isExcelFile(entry, url = '') {
  const { cleanUrl, nameOrPath, mimeOrType } = getFileMeta(entry, url)
  return (
    cleanUrl.endsWith('.xlsm') ||
    cleanUrl.endsWith('.xlsx') ||
    cleanUrl.endsWith('.xls') ||
    nameOrPath.includes('.xlsm') ||
    nameOrPath.includes('.xlsx') ||
    nameOrPath.includes('.xls') ||
    mimeOrType.includes('sheet') ||
    mimeOrType.includes('excel')
  )
}

function isPdfFile(entry, url = '') {
  if (isExcelFile(entry, url)) return false
  const { cleanUrl, nameOrPath, mimeOrType } = getFileMeta(entry, url)
  return (
    cleanUrl.endsWith('.pdf') ||
    nameOrPath.includes('.pdf') ||
    mimeOrType.includes('pdf')
  )
}

function parseFilesArray(filesField) {
  if (!filesField) return []
  let parsed = filesField
  if (typeof parsed === 'string') {
    try {
      parsed = JSON.parse(parsed)
    } catch {
      return [parsed]
    }
  }
  if (Array.isArray(parsed)) return parsed
  if (typeof parsed === 'object') return [parsed]
  return []
}

function extractUrlFromEntry(entry) {
  if (typeof entry === 'string') return entry
  if (entry && typeof entry === 'object') {
    return entry.url || entry.pdf_url || entry.file_url || entry.publicUrl || ''
  }
  return ''
}

function extractPdfUrls(filesField) {
  return parseFilesArray(filesField)
    .map((entry) => {
      const url = extractUrlFromEntry(entry)
      return url && isPdfFile(entry, url) ? url : ''
    })
    .filter(Boolean)
}

function extractExcelUrl(filesField) {
  const found = parseFilesArray(filesField)
    .map((entry) => {
      const url = extractUrlFromEntry(entry)
      return url && isExcelFile(entry, url) ? url : ''
    })
    .filter(Boolean)

  return found[0] || ''
}

async function fetchRvgFilesByPhone(rawPhone) {
  const folderPhone = normalizePhoneFolder(rawPhone)
  if (!folderPhone) return []

  const prefix = `${encodeURIComponent(folderPhone)}/`
  const res = await fetch(`${R2_RVG_BASE_URL}/?list-type=2&prefix=${prefix}`)
  if (!res.ok) {
    throw new Error(`R2 list failed (${res.status})`)
  }

  const xmlText = await res.text()
  const xmlDoc = new DOMParser().parseFromString(xmlText, 'text/xml')
  const contents = Array.from(xmlDoc.getElementsByTagName('Contents'))

  return contents
    .map((node) => {
      const key = node.getElementsByTagName('Key')[0]?.textContent || ''
      const size = Number(node.getElementsByTagName('Size')[0]?.textContent || 0)
      const lastModified =
        node.getElementsByTagName('LastModified')[0]?.textContent || ''
      const fileName = key.split('/').pop() || ''
      const encodedKey = key
        .split('/')
        .map((part) => encodeURIComponent(part))
        .join('/')

      return {
        key,
        fileName,
        size,
        lastModified,
        url: `${R2_RVG_BASE_URL}/${encodedKey}`
      }
    })
    .filter(
      (item) =>
        item.key &&
        !item.key.endsWith('/') &&
        /\.(jpe?g|png|webp)$/i.test(item.fileName)
    )
}

async function generateAndDownloadPaymentPng(excelUrl, item) {
  const response = await fetch(excelUrl)
  if (!response.ok) {
    throw new Error('Failed to fetch Excel file')
  }

  const buffer = await response.arrayBuffer()
  const workbook = XLSX.read(buffer, { type: 'array' })

  let totalBill = ''
  let payments = []

  const sheetIndicesToCheck = []
  for (let i = workbook.SheetNames.length - 1; i >= 1; i--) {
    sheetIndicesToCheck.push(i)
  }

  for (const sheetIdx of sheetIndicesToCheck) {
    const sheetName = workbook.SheetNames[sheetIdx]
    const sheet = workbook.Sheets[sheetName]
    if (!sheet) continue

    const rawRows = XLSX.utils.sheet_to_json(sheet, {
      header: 1,
      defval: '',
      raw: false
    })

    if (!totalBill && rawRows[1]?.[1]) {
      totalBill = String(rawRows[1][1]).trim()
    }

    const candidateRows = rawRows
      .slice(4)
      .map((row) => ({
        date: String(row[0] ?? '').trim(),
        paid: String(row[2] ?? '').trim(),
        due: String(row[3] ?? '').trim()
      }))
      .filter((r) => {
        const hasDate = r.date !== '' && r.date.toLowerCase() !== 'date'
        const hasPaid = r.paid !== '' && !r.paid.toLowerCase().includes('paid')
        const hasDue = r.due !== '' && !r.due.toLowerCase().includes('due')
        return hasDate || hasPaid || hasDue
      })

    if (candidateRows.length > 0) {
      payments = candidateRows
      break
    }
  }

  const width = 840
  const outerMargin = 24
  const cardX = outerMargin
  const cardY = outerMargin
  const cardWidth = width - outerMargin * 2

  const headerSectionHeight = totalBill ? 156 : 128
  const tableHeaderHeight = 46
  const rowHeight = 44
  const footerHeight = 44
  const safeRows =
    payments.length > 0 ? payments : [{ date: '-', paid: '0', due: '0' }]

  const cardHeight =
    headerSectionHeight +
    tableHeaderHeight +
    safeRows.length * rowHeight +
    footerHeight
  const height = cardHeight + outerMargin * 2

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const drawRoundRect = (x, y, w, h, r) => {
    const radius = Math.min(r, w / 2, h / 2)
    ctx.beginPath()
    ctx.moveTo(x + radius, y)
    ctx.arcTo(x + w, y, x + w, y + h, radius)
    ctx.arcTo(x + w, y + h, x, y + h, radius)
    ctx.arcTo(x, y + h, x, y, radius)
    ctx.arcTo(x, y, x + w, y, radius)
    ctx.closePath()
  }

  ctx.fillStyle = '#F7F5F0'
  ctx.fillRect(0, 0, width, height)

  drawRoundRect(cardX, cardY, cardWidth, cardHeight, 24)
  ctx.fillStyle = '#FCFBF9'
  ctx.fill()
  ctx.lineWidth = 1.5
  ctx.strokeStyle = '#E6DFD5'
  ctx.stroke()

  ctx.save()
  drawRoundRect(cardX, cardY, cardWidth, 6, 24)
  ctx.fillStyle = '#A68A64'
  ctx.fill()
  ctx.restore()

  const contentX = cardX + 28
  const contentWidth = cardWidth - 56

  ctx.fillStyle = '#A68A64'
  ctx.font = "bold 12px 'Times New Roman', sans-serif"
  ctx.fillText('DIGITAL PRESCRIPTION & BILLING PORTAL', contentX, cardY + 34)

  ctx.fillStyle = '#2C2A29'
  ctx.font = "bold 22px 'Times New Roman', sans-serif"
  ctx.fillText(
    'Dr. Asir Mosaddeque Sakib — Payment Receipt',
    contentX,
    cardY + 62
  )

  ctx.fillStyle = '#5C5852'
  ctx.font = "15px 'Times New Roman', sans-serif"
  ctx.fillText(
    `Patient: ${item.name || 'Patient'}   •   Mobile: ${item.phone || ''}`,
    contentX,
    cardY + 90
  )

  if (totalBill) {
    ctx.fillStyle = '#2C2A29'
    ctx.font = "bold 15px 'Times New Roman', sans-serif"
    ctx.fillText(`Total Treatment Bill: ${totalBill} Tk`, contentX, cardY + 118)
  }

  const tableHeaderY = cardY + headerSectionHeight
  drawRoundRect(contentX, tableHeaderY, contentWidth, 38, 12)
  ctx.fillStyle = '#F7F5F0'
  ctx.fill()
  ctx.lineWidth = 1
  ctx.strokeStyle = '#DFD6C7'
  ctx.stroke()

  const colDateX = contentX + 18
  const colPaidX = contentX + 255
  const colDueX = contentX + 495
  const textCenterOffset = 24

  ctx.fillStyle = '#2C2A29'
  ctx.font = "bold 14px 'Times New Roman', sans-serif"
  ctx.fillText('Date', colDateX, tableHeaderY + textCenterOffset)
  ctx.fillText('Paid Amount (Tk)', colPaidX, tableHeaderY + textCenterOffset)
  ctx.fillText('Due / Remaining (Tk)', colDueX, tableHeaderY + textCenterOffset)

  const rowsStartY = tableHeaderY + tableHeaderHeight
  ctx.font = "15px 'Times New Roman', sans-serif"

  safeRows.forEach((row, index) => {
    const rowTopY = rowsStartY + index * rowHeight

    if (index % 2 === 1) {
      drawRoundRect(contentX, rowTopY + 2, contentWidth, rowHeight - 4, 10)
      ctx.fillStyle = '#F7F5F0'
      ctx.fill()
    }

    if (index < safeRows.length - 1) {
      ctx.beginPath()
      ctx.moveTo(contentX + 12, rowTopY + rowHeight)
      ctx.lineTo(contentX + contentWidth - 12, rowTopY + rowHeight)
      ctx.strokeStyle = '#EFEAE1'
      ctx.lineWidth = 1
      ctx.stroke()
    }

    const rowTextY = rowTopY + 27
    ctx.fillStyle = '#2C2A29'
    ctx.fillText(row.date || '-', colDateX, rowTextY)

    ctx.fillStyle = '#2C2A29'
    ctx.font = "bold 15px 'Times New Roman', sans-serif"
    ctx.fillText(row.paid || '0', colPaidX, rowTextY)

    const dueValue = String(row.due ?? '0').trim()
    const hasDue = dueValue !== '' && dueValue !== '0'
    ctx.fillStyle = hasDue ? '#A68A64' : '#5C5852'
    ctx.font = hasDue
      ? "bold 15px 'Times New Roman', sans-serif"
      : "15px 'Times New Roman', sans-serif"
    ctx.fillText(dueValue || '0', colDueX, rowTextY)

    ctx.font = "15px 'Times New Roman', sans-serif"
  })

  const footerY = rowsStartY + safeRows.length * rowHeight + 24
  ctx.fillStyle = '#5C5852'
  ctx.font = "12px 'Times New Roman', sans-serif"
  ctx.fillText(
    'Generated at chamber • Payment receipt extracted from latest history sheet',
    contentX,
    footerY
  )

  await new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        const objectUrl = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = objectUrl
        a.download = `Payment_Receipt_${item.phone || 'patient'}.png`
        document.body.appendChild(a)
        a.click()
        a.remove()

        setTimeout(() => {
          window.URL.revokeObjectURL(objectUrl)
        }, 1000)
      }
      resolve()
    }, 'image/png')
  })
}

export default function PrescriptionLookupPage() {
  const [lang, setLang] = useState('bn')
  const [phone, setPhone] = useState('')
  const [records, setRecords] = useState([])
  const [standaloneXrays, setStandaloneXrays] = useState([])
  const [standaloneXrayLoading, setStandaloneXrayLoading] = useState(false)
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [generatingId, setGeneratingId] = useState(null)

  const [openXrayKeys, setOpenXrayKeys] = useState({})
  const [xrayByKey, setXrayByKey] = useState({})
  const [xrayLoadingKey, setXrayLoadingKey] = useState(null)
  const [xrayErrorByKey, setXrayErrorByKey] = useState({})
  const [downloadingXrayKey, setDownloadingXrayKey] = useState(null)

  const t = TEXT[lang]

  const handleSearch = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setSearched(true)
    setOpenXrayKeys({})
    setXrayErrorByKey({})

    const cleanPhone = phone.replace(/\D/g, '').trim()
    if (cleanPhone.length < 10) {
      setErrorMsg(t.invalidPhone)
      setRecords([])
      setStandaloneXrays([])
      return
    }

    const last10 = cleanPhone.slice(-10)

    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('patients')
        .select('*')
        .ilike('phone', `%${last10}%`)

      if (error) {
        console.error('Supabase search error:', error)
        setErrorMsg(`${t.searchErrorPrefix} ${error.message}`)
        setRecords([])
        setStandaloneXrays([])
      } else {
        const rows = data || []
        setRecords(rows)
        if (rows.length === 0) {
          setStandaloneXrayLoading(true)
          try {
            const rvgFiles = await fetchRvgFilesByPhone(cleanPhone)
            setStandaloneXrays(rvgFiles)
          } catch (rvgErr) {
            console.error('Standalone RVG fetch error:', rvgErr)
            setStandaloneXrays([])
          } finally {
            setStandaloneXrayLoading(false)
          }
        } else {
          setStandaloneXrays([])
        }
      }
    } catch (err) {
      console.error('Error:', err)
      setErrorMsg(t.networkError)
      setRecords([])
      setStandaloneXrays([])
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadPdfOnly = async (url, item, fileIndex = 0) => {
    try {
      const response = await fetch(url)
      const blob = await response.blob()
      const objectUrl = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = objectUrl
      a.download = `Prescription_${item.phone || 'patient'}_${item.id || 'rec'}_${fileIndex + 1}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.URL.revokeObjectURL(objectUrl)
    } catch (err) {
      console.error('PDF download error:', err)
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  const handleDownloadPaymentOnly = async (excelUrl, item, rowKey) => {
    setGeneratingId(rowKey)
    try {
      await generateAndDownloadPaymentPng(excelUrl, item)
    } catch (err) {
      console.error('Payment receipt error:', err)
      alert(t.downloadAlert)
    } finally {
      setGeneratingId(null)
    }
  }

  const handleToggleXrayPanel = async (item, rowKey) => {
    const isCurrentlyOpen = !!openXrayKeys[rowKey]
    if (isCurrentlyOpen) {
      setOpenXrayKeys((prev) => ({ ...prev, [rowKey]: false }))
      return
    }

    setOpenXrayKeys((prev) => ({ ...prev, [rowKey]: true }))
    setXrayErrorByKey((prev) => ({ ...prev, [rowKey]: '' }))

    if (xrayByKey[rowKey]) return

    setXrayLoadingKey(rowKey)
    try {
      const files = await fetchRvgFilesByPhone(item.phone || phone)
      setXrayByKey((prev) => ({ ...prev, [rowKey]: files }))
    } catch (err) {
      console.error('RVG fetch error:', err)
      setXrayErrorByKey((prev) => ({ ...prev, [rowKey]: t.xrayError }))
    } finally {
      setXrayLoadingKey(null)
    }
  }

  const handleDownloadSingleXray = async (xrayFile, item, itemKey) => {
    setDownloadingXrayKey(itemKey)
    try {
      const res = await fetch(xrayFile.url)
      if (!res.ok) throw new Error('Failed to fetch X-ray image')
      const blob = await res.blob()
      const objectUrl = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = objectUrl
      a.download =
        xrayFile.fileName || `RVG_${normalizePhoneFolder(item.phone || phone)}.jpg`
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => window.URL.revokeObjectURL(objectUrl), 1000)
    } catch (err) {
      console.error('X-ray download error:', err)
      window.open(xrayFile.url, '_blank', 'noopener,noreferrer')
    } finally {
      setDownloadingXrayKey(null)
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#2C2A29] px-4 py-8 sm:py-12 md:py-16">
      <div className="max-w-2xl mx-auto space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full border border-[#E6DFD5] bg-[#FCFBF9] hover:border-[#A68A64] transition-colors"
          >
            <span>←</span>
            <span>{t.backHome}</span>
          </a>

          <div className="flex items-center gap-2.5 sm:gap-3 ml-auto">
            <span className="text-[11px] sm:text-xs font-semibold text-[#A68A64]">
              {t.portalLabel}
            </span>

            <button
              type="button"
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              aria-label="Toggle Language"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#DFD6C7] bg-[#FCFBF9] hover:bg-[#2C2A29] hover:text-[#F7F5F0] hover:border-[#2C2A29] text-[#2C2A29] text-xs font-bold transition-all duration-300 cursor-pointer shadow-2xs"
            >
              <span>🌐</span>
              <span>{t.toggleBtn}</span>
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E6DFD5] bg-[#FCFBF9] p-5 sm:p-6 md:p-8 shadow-sm space-y-5">
          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#2C2A29]">
              {t.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#5C5852] leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <input
              type="tel"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))
              }
              placeholder={t.phonePlaceholder}
              maxLength="11"
              required
              className="flex-1 px-4 py-3 rounded-2xl border border-[#DFD6C7] bg-[#F7F5F0] text-sm font-medium text-[#2C2A29] outline-none focus:border-[#A68A64]"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-2xl bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] font-semibold text-sm transition-colors cursor-pointer shrink-0"
            >
              {loading ? t.searching : t.searchBtn}
            </button>
          </form>

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-xs sm:text-sm text-rose-800 font-medium">
              {errorMsg}
            </div>
          )}

          {searched && !loading && !errorMsg && (
            <div className="pt-2 space-y-3">
              {records.length === 0 ? (
                standaloneXrayLoading ? (
                  <div className="p-5 rounded-2xl bg-[#F7F5F0] border border-[#E6DFD5] text-center text-xs sm:text-sm text-[#5C5852]">
                    {t.xrayLoading}
                  </div>
                ) : standaloneXrays.length > 0 ? (
                  <div className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E6DFD5] space-y-3">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-[#2C2A29]">
                        {t.defaultPatientName}
                      </p>
                      <p className="text-xs text-[#5C5852]">
                        {t.mobileLabel}: {normalizePhoneFolder(phone)} • {t.xrayFoundPrefix}{' '}
                        {standaloneXrays.length} {t.xrayFoundSuffix}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E6DFD5]">
                      {standaloneXrays.map((xrayFile, xIdx) => {
                        const itemKey = `standalone_${xrayFile.key || xIdx}`
                        const kbSize = Math.max(
                          1,
                          Math.round((xrayFile.size || 0) / 1024)
                        )
                        const isDownloadingThis = downloadingXrayKey === itemKey

                        return (
                          <div
                            key={itemKey}
                            className="p-3 rounded-2xl bg-[#FCFBF9] border border-[#E6DFD5] flex flex-col justify-between gap-2.5"
                          >
                            <div className="w-full h-36 rounded-xl bg-[#1E1D1B] overflow-hidden flex items-center justify-center border border-[#DFD6C7]">
                              <img
                                src={xrayFile.url}
                                alt={xrayFile.fileName}
                                loading="lazy"
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>

                            <div className="space-y-0.5">
                              <p className="text-xs font-bold text-[#2C2A29]">
                                {`${t.xrayItemLabel} #${xIdx + 1}`}{' '}
                                <span className="font-normal text-[#5C5852]">
                                  ({kbSize} KB)
                                </span>
                              </p>
                              <p className="text-[11px] text-[#5C5852] break-all">
                                {xrayFile.fileName}
                              </p>
                            </div>

                            <button
                              type="button"
                              disabled={isDownloadingThis}
                              onClick={() =>
                                handleDownloadSingleXray(xrayFile, { phone }, itemKey)
                              }
                              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] text-xs font-semibold transition-colors cursor-pointer"
                            >
                              <span>⬇️</span>
                              <span>
                                {isDownloadingThis
                                  ? t.xrayDownloading
                                  : t.xrayDownloadBtn}
                              </span>
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="p-5 rounded-2xl bg-[#F7F5F0] border border-[#E6DFD5] text-center text-xs sm:text-sm text-[#5C5852]">
                    {t.noRecords}
                  </div>
                )
              ) : (
                records.map((item, idx) => {
                  const pdfUrls = extractPdfUrls(item.files)
                  const excelUrl = extractExcelUrl(item.files)
                  const rowKey = item.id ?? idx
                  const isXrayOpen = !!openXrayKeys[rowKey]
                  const isXrayLoading = xrayLoadingKey === rowKey
                  const xrayError = xrayErrorByKey[rowKey] || ''
                  const xrayFiles = xrayByKey[rowKey] || []

                  return (
                    <div
                      key={rowKey}
                      className="p-4 rounded-2xl bg-[#F7F5F0] border border-[#E6DFD5] space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <p className="text-sm font-bold text-[#2C2A29]">
                            {item.name || t.defaultPatientName}
                          </p>
                          <p className="text-xs text-[#5C5852]">
                            {t.mobileLabel}: {item.phone}
                            {item.created_at
                              ? ` • ${t.dateLabel}: ${new Date(
                                  item.created_at
                                ).toLocaleDateString(
                                  lang === 'bn' ? 'bn-BD' : 'en-US'
                                )}`
                              : ''}
                          </p>
                          {item.description && (
                            <p className="text-xs text-[#5C5852] pt-0.5">
                              {item.description}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {pdfUrls.length > 0 ? (
                            pdfUrls.map((url, fIdx) => (
                              <button
                                key={fIdx}
                                type="button"
                                onClick={() =>
                                  handleDownloadPdfOnly(url, item, fIdx)
                                }
                                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] text-xs font-semibold transition-colors cursor-pointer"
                              >
                                <span>📄</span>
                                <span>
                                  {pdfUrls.length > 1
                                    ? `${t.downloadMultiPrefix} ${fIdx + 1} ${t.downloadMultiSuffix}`.trim()
                                    : t.downloadSingle}
                                </span>
                              </button>
                            ))
                          ) : (
                            <span className="text-xs text-[#5C5852] px-3 py-1.5 rounded-full bg-[#FCFBF9] border border-[#E6DFD5]">
                              {t.noPdfBadge}
                            </span>
                          )}

                          {excelUrl && (
                            <button
                              type="button"
                              disabled={generatingId === rowKey}
                              onClick={() =>
                                handleDownloadPaymentOnly(excelUrl, item, rowKey)
                              }
                              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#A68A64] bg-[#FCFBF9] text-[#2C2A29] hover:bg-[#A68A64] hover:text-[#F7F5F0] text-xs font-semibold transition-colors cursor-pointer"
                            >
                              <span>🧾</span>
                              <span>
                                {generatingId === rowKey
                                  ? t.generatingPayment
                                  : t.downloadPaymentBtn}
                              </span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleToggleXrayPanel(item, rowKey)}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#2C2A29] bg-[#FCFBF9] text-[#2C2A29] hover:bg-[#2C2A29] hover:text-[#F7F5F0] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <span>🦷</span>
                            <span>{isXrayOpen ? t.xrayHideBtn : t.xrayBtn}</span>
                          </button>
                        </div>
                      </div>

                      {isXrayOpen && (
                        <div className="pt-3 border-t border-[#E6DFD5] space-y-3">
                          {isXrayLoading ? (
                            <p className="text-xs text-[#5C5852]">
                              {t.xrayLoading}
                            </p>
                          ) : xrayError ? (
                            <p className="text-xs text-rose-700 font-medium">
                              {xrayError}
                            </p>
                          ) : xrayFiles.length === 0 ? (
                            <p className="text-xs text-[#5C5852]">
                              {t.xrayEmpty}
                            </p>
                          ) : (
                            <>
                              <p className="text-xs font-semibold text-[#5C5852]">
                                {`${t.xrayFoundPrefix} ${xrayFiles.length} ${t.xrayFoundSuffix}`}
                              </p>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {xrayFiles.map((xrayFile, xIdx) => {
                                  const itemKey = `${rowKey}_${xrayFile.key || xIdx}`
                                  const kbSize = Math.max(
                                    1,
                                    Math.round((xrayFile.size || 0) / 1024)
                                  )
                                  const isDownloadingThis =
                                    downloadingXrayKey === itemKey

                                  return (
                                    <div
                                      key={itemKey}
                                      className="p-3 rounded-2xl bg-[#FCFBF9] border border-[#E6DFD5] flex flex-col justify-between gap-2.5"
                                    >
                                      <div className="w-full h-36 rounded-xl bg-[#1E1D1B] overflow-hidden flex items-center justify-center border border-[#DFD6C7]">
                                        <img
                                          src={xrayFile.url}
                                          alt={xrayFile.fileName}
                                          loading="lazy"
                                          className="max-w-full max-h-full object-contain"
                                        />
                                      </div>

                                      <div className="space-y-0.5">
                                        <p className="text-xs font-bold text-[#2C2A29]">
                                          {`${t.xrayItemLabel} #${xIdx + 1}`}{' '}
                                          <span className="font-normal text-[#5C5852]">
                                            ({kbSize} KB)
                                          </span>
                                        </p>
                                        <p className="text-[11px] text-[#5C5852] break-all">
                                          {xrayFile.fileName}
                                        </p>
                                      </div>

                                      <button
                                        type="button"
                                        disabled={isDownloadingThis}
                                        onClick={() =>
                                          handleDownloadSingleXray(
                                            xrayFile,
                                            item,
                                            itemKey
                                          )
                                        }
                                        className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2C2A29] text-[#F7F5F0] hover:bg-[#A68A64] text-xs font-semibold transition-colors cursor-pointer"
                                      >
                                        <span>⬇️</span>
                                        <span>
                                          {isDownloadingThis
                                            ? t.xrayDownloading
                                            : t.xrayDownloadBtn}
                                        </span>
                                      </button>
                                    </div>
                                  )
                                })}
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}