import type { Metadata } from 'next'
import CustomCursor from '@/components/CustomCursor'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vikas Gupta | Senior Flutter Developer',
  description: 'Senior Flutter Developer with 5 years of cross-platform mobile development across fintech, agritech, and edtech. 10+ production apps shipped.',
  keywords: 'Flutter Developer, Dart, Mobile Developer, Android, iOS, Firebase, India',
  openGraph: {
    title: 'Vikas Gupta | Senior Flutter Developer',
    description: 'Senior Flutter Developer. 5 years. 10+ apps shipped.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
