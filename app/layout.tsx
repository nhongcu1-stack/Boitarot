import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BoiTarot.vn - Bói bài Tarot online miễn phí',
  description: 'Website chuyên về bói Tarot nhằm giúp người dùng giải đáp thắc mắc, khám phá và hiểu sâu hơn về các khía cạnh khác nhau trong cuộc sống.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}
