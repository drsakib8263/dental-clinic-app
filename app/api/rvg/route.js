import { NextResponse } from 'next/server'
import { S3Client, ListObjectsV2Command } from '@aws-sdk/client-s3'

const PUBLIC_BASE_URL = 'https://rvg.drsakib.com'
const BUCKET_NAME = process.env.R2_BUCKET_NAME || 'drsakib-rvg'

const s3 = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || ''
  }
})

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

  try {
    const command = new ListObjectsV2Command({
      Bucket: BUCKET_NAME,
      Prefix: `${phone}/`
    })
    const response = await s3.send(command)
    const contents = response.Contents || []

    const files = contents
      .filter((item) => item.Key && !item.Key.endsWith('/') && /\.(jpe?g|png|webp)$/i.test(item.Key))
      .map((item) => ({
        key: item.Key,
        fileName: item.Key.split('/').pop(),
        size: item.Size || 0,
        url: `${PUBLIC_BASE_URL}/${item.Key.split('/').map(encodeURIComponent).join('/')}`
      }))

    return NextResponse.json({ files })
  } catch (err) {
    console.error('R2 ListObjectsV2 error:', err)
    return NextResponse.json({ files: [], error: err.message }, { status: 500 })
  }
}