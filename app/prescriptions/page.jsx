async function generateAndDownloadPaymentPng(excelUrl, item) {
  const response = await fetch(excelUrl)
  if (!response.ok) {
    throw new Error('Failed to fetch Excel file')
  }

  const buffer = await response.arrayBuffer()
  const workbook = XLSX.read(buffer, { type: 'array' })

  let totalBill = ''
  let payments = []

  // Sheet 1 (index 0) বাদ দিয়ে শেষের দিকের (লেটেস্ট) শিট থেকে শুরু করে Sheet 2 পর্যন্ত খোঁজা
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

    // 5 নম্বর সারি (index 4) থেকে নিচে A (col 0), C (col 2), D (col 3) কলাম নেওয়া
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

  // রাউন্ডেড রেকট্যাঙ্গেল হেল্পার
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

  // ১. পেজের মেইন ব্যাকগ্রাউন্ড (#F7F5F0)
  ctx.fillStyle = '#F7F5F0'
  ctx.fillRect(0, 0, width, height)

  // ২. মূল কার্ড সারফেস (#FCFBF9) + বর্ডার (#E6DFD5)
  drawRoundRect(cardX, cardY, cardWidth, cardHeight, 24)
  ctx.fillStyle = '#FCFBF9'
  ctx.fill()
  ctx.lineWidth = 1.5
  ctx.strokeStyle = '#E6DFD5'
  ctx.stroke()

  // ৩. উপরের গোল্ড অ্যাকসেন্ট স্ট্রিপ (#A68A64)
  ctx.save()
  drawRoundRect(cardX, cardY, cardWidth, 6, 24)
  ctx.fillStyle = '#A68A64'
  ctx.fill()
  ctx.restore()

  // ৪. হেডার ও পেশেন্ট তথ্য
  const contentX = cardX + 28
  const contentWidth = cardWidth - 56

  ctx.fillStyle = '#A68A64'
  ctx.font = "bold 12px 'Times New Roman', sans-serif"
  ctx.fillText('DIGITAL PRESCRIPTION & BILLING PORTAL', contentX, cardY + 34)

  ctx.fillStyle = '#2C2A29'
  ctx.font = "bold 22px 'Times New Roman', sans-serif"
  ctx.fillText(
    'Dr. Asir Mosaddeque Sakib — Payment Summary',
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

  // ৫. টেবিল হেডার ব্যাজ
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

  // ৬. পেমেন্ট সারিগুলো রেন্ডার করা
  const rowsStartY = tableHeaderY + tableHeaderHeight
  ctx.font = "15px 'Times New Roman', sans-serif"

  safeRows.forEach((row, index) => {
    const rowTopY = rowsStartY + index * rowHeight

    if (index % 2 === 1) {
      drawRoundRect(contentX, rowTopY + 2, contentWidth, rowHeight - 4, 10)
      ctx.fillStyle = '#F7F5F0'
      ctx.fill()
    }

    // সারিগুলোর মাঝে সূক্ষ্ম বিভাজক রেখা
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

  // ৭. নিচের ফুটার নোট
  const footerY = rowsStartY + safeRows.length * rowHeight + 24
  ctx.fillStyle = '#5C5852'
  ctx.font = "12px 'Times New Roman', sans-serif"
  ctx.fillText(
    'Generated at chamber • Payment summary extracted from latest history sheet',
    contentX,
    footerY
  )

  // ৮. মেমরিতে PNG Blob তৈরি করে সাথে সাথে ডাউনলোড ও ক্লিনআপ
  await new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        const objectUrl = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = objectUrl
        a.download = `Payment_Summary_${item.phone || 'patient'}.png`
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