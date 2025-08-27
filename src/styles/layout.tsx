import './globals.css'

export const metadata = {
  title: 'Twitch',
  description: 'Streams',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-150">{children}</body>
    </html>
  )
}
