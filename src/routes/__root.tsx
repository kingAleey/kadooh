import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'


import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'King Kadooh — Web Developer & Cyber Security Specialist',
      },
      {
        name: 'description',
        content:
          'King Kadooh — Web Developer, Cyber Security Specialist, and Web3/DeFi enthusiast. Available for freelance web development, security audits, and crypto consulting.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
] as const

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="sticky top-0 z-10 border-b border-gray-100 bg-white/80 backdrop-blur">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
            <Link to="/" className="text-lg font-bold tracking-tight text-gray-900">
              King Kadooh
            </Link>
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 [&.active]:text-gray-900"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>
        {children}
        <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} King Kadooh. All rights reserved.
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
