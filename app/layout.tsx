import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SlackExpense — Track Project Expenses in Slack Threads',
  description: 'Automatically monitor Slack threads for expense mentions, extract amounts, categorize spending, and generate reports. Built for freelancers and agencies.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="43d757b9-9afc-42c9-8f5c-cd95e0d864a8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
