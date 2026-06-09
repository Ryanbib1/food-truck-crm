'use client'

interface RootLayoutProps {
  children: React.ReactNode
}
export default function AppLayout({ children }: RootLayoutProps) {
  return (
    <div>
      {children}
    </div>
  )
}
