import { NextResponse } from 'next/server'

const R2_RVG_BASE_URL = 'https://rvg.drsakib.com'

function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '')
  if (digits.startsWith('880') && digits.length === 13) return '0' + digits.slice(3)
  if (digits.length === 10 && digits.startsWith('1')) return '0' + digits
  return digits
}

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const phone = normalizePhone(searchParams.get('phone'))
  if (!phone) return NextResponse.json({ files: [] })

  const listUrl = `${R2_RVG_BASE_URL}/?list-type=2&prefix=${encodeURIComponent(phone + '/')}`
  const res = await fetch(listUrl, { cache: 'no-store' })
  if (!res.ok) return NextResponse.json({ files: [], error: `R2 status ${res.status}` })

  const xml = await res.text()
  const keys = [...xml.matchAll(/<Key>([^<]+)<\/Key>/g)].map((m) => m[1])
  const files = keys
    .filter((k) => !k.endsWith('/') && /\.(jpe?g|png|webp)$/i.test(k))
    .map((key) => ({
      key,
      fileName: key.split('/').pop(),
      url: `${R2_RVG_BASE_URL}/${key.split('/').map(encodeURIComponent).join('/')}`
    }))

  return NextResponse.json({ files })
}