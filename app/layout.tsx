import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interview Code Replay — Record & Replay Coding Interviews',
  description: 'Record coding interview sessions with syntax highlighting, replay at any speed, and get automated scoring reports. Built for engineering managers and HR teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="026347cd-a9da-48ee-a78a-bf1f79d07b18"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
