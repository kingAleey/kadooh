import { createFileRoute, Link } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  ArrowUpRight,
  Send,
  MessageCircle,
  MessagesSquare,
  Mail,
  Instagram,
  Music2,
  Twitter,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const roles = [
  'Web Developer',
  'Cyber Security Specialist',
  'Bybit Affiliate',
  'Web3 Enthusiast 🦅',
  'Online Entrepreneur 👨🏻‍💻',
  'DeFi & Airdrop Hunter 🥷🏻',
  '📚 Tutor & Coach',
  'Promoter 🗣️',
  'Crypto Trader 📊',
]

const platforms = [
  {
    name: 'X (Twitter)',
    handle: '@kingkadooh',
    href: 'https://twitter.com/',
    icon: Twitter,
  },
  {
    name: 'TikTok',
    handle: '@kingkadooh',
    href: 'https://www.tiktok.com/',
    icon: Music2,
  },
  {
    name: 'Instagram',
    handle: '@kingkadooh',
    href: 'https://instagram.com/',
    icon: Instagram,
  },
  {
    name: 'WhatsApp',
    handle: 'Chat directly',
    href: 'https://wa.me/',
    icon: MessageCircle,
  },
  {
    name: 'Telegram',
    handle: '@kingkadooh',
    href: 'https://t.me/',
    icon: Send,
  },
  {
    name: 'Discord',
    handle: 'Join the server',
    href: 'https://discord.com/',
    icon: MessagesSquare,
  },
  {
    name: 'Email',
    handle: 'hello@kingkadooh.com',
    href: 'mailto:hello@kingkadooh.com',
    icon: Mail,
  },
]

const skills = [
  'React & JavaScript',
  'Responsive Web Design',
  'Network & Web Security',
  'Vulnerability Assessment',
  'Blockchain & Web3',
  'DeFi Strategy',
  'Crypto Trading',
  'Wallet Security',
  'Community Coaching',
  'Content Promotion',
]

const interests = [
  {
    emoji: '💻',
    title: 'Web Development',
    description: 'Building fast, clean, responsive sites and apps.',
  },
  {
    emoji: '🛡️',
    title: 'Cyber Security',
    description: 'Auditing sites and wallets to keep people safe online.',
  },
  {
    emoji: '🥷🏻',
    title: 'DeFi & Airdrops',
    description: 'Hunting emerging protocols and testnet opportunities.',
  },
  {
    emoji: '📊',
    title: 'Crypto Trading',
    description: 'Trading spot and futures markets with discipline.',
  },
]

function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
        <Badge variant="secondary" className="mb-6 px-3 py-1 text-sm">
          🟢 Available for work
        </Badge>
        <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gray-900 text-3xl font-bold text-white">
          KK
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          King Kadooh
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          {roles.join(' · ')}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-6 py-3 font-medium text-white transition-colors hover:bg-gray-800"
          >
            Work With Me
          </Link>
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-900 transition-colors hover:bg-gray-50"
          >
            View Resume
          </Link>
        </div>
      </section>

      {/* Platforms */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-widest text-gray-400">
          01 — Platforms
        </h2>
        <p className="mb-6 text-2xl font-bold text-gray-900">
          Find me across the web
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-gray-200 px-5 py-4 transition-colors hover:border-gray-900"
            >
              <div className="flex items-center gap-3">
                <platform.icon className="h-5 w-5 text-gray-700" />
                <div>
                  <p className="font-medium text-gray-900">{platform.name}</p>
                  <p className="text-sm text-gray-500">{platform.handle}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-gray-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-widest text-gray-400">
          02 — About
        </h2>
        <p className="mb-6 text-2xl font-bold text-gray-900">Who I am</p>
        <Card>
          <CardContent className="pt-6">
            <p className="leading-relaxed text-gray-700">
              I'm King Kadooh, a web developer and cyber security specialist
              with a deep footing in the crypto and Web3 space. By day I
              design and build clean, responsive websites and harden them
              against common security threats. By night I'm researching DeFi
              protocols, hunting airdrops, and trading the markets — all
              while coaching newcomers through their first steps in Web3 and
              promoting the tools and platforms I trust, including as a
              Bybit affiliate.
            </p>
            <p className="mt-4 leading-relaxed text-gray-700">
              I combine technical skill with genuine crypto-market experience,
              which means I don't just build a site or explain a concept — I
              build it the way someone who actually uses these tools every
              day would. Currently open to freelance web development,
              security consulting, and Web3 collaboration opportunities.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Skills */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-widest text-gray-400">
          03 — Skills
        </h2>
        <p className="mb-6 text-2xl font-bold text-gray-900">
          What I bring to the table
        </p>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge key={skill} variant="outline" className="px-3 py-1.5 text-sm">
              {skill}
            </Badge>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-widest text-gray-400">
          04 — Interests
        </h2>
        <p className="mb-6 text-2xl font-bold text-gray-900">
          What keeps me curious
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {interests.map((interest) => (
            <Card key={interest.title}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <span className="text-2xl">{interest.emoji}</span>
                  {interest.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{interest.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="max-w-4xl mx-auto px-4 pb-24 pt-6">
        <Card className="bg-gray-900 text-white">
          <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
            <h2 className="text-3xl font-bold">
              Available for freelance & contract work
            </h2>
            <p className="max-w-xl text-gray-300">
              Web development, security audits, and Web3/DeFi consulting —
              let's talk about your project.
            </p>
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-medium text-gray-900 transition-colors hover:bg-gray-100"
            >
              Get In Touch
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
