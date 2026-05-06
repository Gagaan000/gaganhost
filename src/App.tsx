import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { supabase } from './lib/supabase'
import { Menu, X, Mail, ExternalLink, Upload, LogOut, User, Package, Settings, Shield, CheckCircle, AlertCircle, Loader2, Code, Zap, BarChart3 } from 'lucide-react'
import { useState, useEffect } from 'react'

// Custom SVG icons
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  )
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
    </svg>
  )
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14"/>
      <path d="m12 5 7 7-7 7"/>
    </svg>
  )
}

function LayersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0l8.57-3.91a1 1 0 0 0 0-1.83Z"/>
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>
    </svg>
  )
}

function SignalIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="2"/>
      <path d="M12 2v4"/>
      <path d="M12 18v4"/>
      <path d="M4.93 4.93l2.83 2.83"/>
      <path d="M16.24 16.24l2.83 2.83"/>
      <path d="M2 12h4"/>
      <path d="M18 12h4"/>
      <path d="M4.93 19.07l2.83-2.83"/>
      <path d="M16.24 7.76l2.83-2.83"/>
    </svg>
  )
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
      <path d="M2 12h20"/>
    </svg>
  )
}

// Types
interface Project {
  id: string
  name: string
  description: string
  subdomain: string
  thumbnail?: string
  tech_stack: string[]
  created_at: string
  status: 'active' | 'deploying' | 'error'
  category?: string
}

// Navigation Component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { user, isAdmin, signOut } = useAuth()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/#projects' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Blog', href: '/#blog' },
    { name: 'Contact', href: '/#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0a0f0d]/95 backdrop-blur-xl border-b border-emerald-500/10' : 'bg-transparent'
    }`}>
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-light tracking-[0.3em] text-white">GAGAN</span>
            <span className="text-xs tracking-[0.4em] text-emerald-400/80">CHATUREVEDI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-xs tracking-[0.2em] text-gray-400 hover:text-emerald-400 transition-colors group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-1/2 w-1 h-1 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-6">
            {user ? (
              <div className="flex items-center space-x-4">
                {isAdmin && (
                  <Link
                    to="/dashboard"
                    className="flex items-center space-x-2 px-5 py-2 border border-emerald-500/30 rounded-full text-xs tracking-wider text-emerald-400 hover:bg-emerald-500/10 transition-all"
                  >
                    <Shield className="w-3 h-3" />
                    <span>DASHBOARD</span>
                  </Link>
                )}
                <button
                  onClick={signOut}
                  className="text-gray-400 hover:text-emerald-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden lg:flex items-center space-x-2 px-5 py-2 border border-emerald-500/30 rounded-full text-xs tracking-wider text-emerald-400 hover:bg-emerald-500/10 transition-all"
              >
                <Shield className="w-3 h-3" />
                <span>DASHBOARD</span>
              </Link>
            )}
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-emerald-400"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-[#0a0f0d]/98 backdrop-blur-xl border-b border-emerald-500/10">
          <div className="px-6 py-8 space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-sm tracking-wider text-gray-400 hover:text-emerald-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

// Hero Section with Nature Theme
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
          alt="Forest waterfall"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f0d] via-[#0a0f0d]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] via-transparent to-[#0a0f0d]/50" />
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Circular Design Element */}
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-emerald-500/20 rounded-full opacity-30" />
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-emerald-500/10 rounded-full" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-light leading-tight">
                <span className="text-white">Building Digital</span>
                <br />
                <span className="text-white">Roots for a</span>
                <br />
                <span className="text-emerald-400">Better Tomorrow</span>
              </h1>
            </div>

            <div className="max-w-md space-y-4">
              <p className="text-gray-400 leading-relaxed">
                Hi, I'm <span className="text-white font-medium">Gagan Chaturvedi Bal Ji Chaturvedi</span>. 
                I craft digital experiences that connect technology with the beauty of nature.
              </p>
            </div>

            <a
              href="#projects"
              className="inline-flex items-center space-x-3 px-8 py-4 border border-emerald-500/40 rounded-full text-sm tracking-wider text-emerald-400 hover:bg-emerald-500/10 transition-all group"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right Stats Panel */}
          <div className="hidden lg:block space-y-6">
            {/* System Status Card */}
            <div className="p-6 bg-[#0f1612]/60 backdrop-blur-sm border border-emerald-500/20 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs tracking-wider text-gray-500">SYSTEM STATUS</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-xs text-emerald-400">All Systems Green</span>
                </div>
              </div>
              <div className="h-12 flex items-end space-x-1">
                {[40, 65, 45, 70, 55, 80, 60, 75, 50, 65, 55, 70].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-emerald-500/30 rounded-t"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Active Projects Card */}
            <div className="p-6 bg-[#0f1612]/60 backdrop-blur-sm border border-emerald-500/20 rounded-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs tracking-wider text-gray-500">ACTIVE PROJECTS</span>
                  <div className="text-4xl font-light text-white mt-1">12</div>
                </div>
                <LayersIcon className="w-8 h-8 text-emerald-400/60" />
              </div>
            </div>

            {/* Nature Sync Card */}
            <div className="p-6 bg-[#0f1612]/60 backdrop-blur-sm border border-emerald-500/20 rounded-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs tracking-wider text-gray-500">NATURE SYNC</span>
                  <div className="text-4xl font-light text-white mt-1">98.6%</div>
                </div>
                <LeafIcon className="w-8 h-8 text-emerald-400/60" />
              </div>
            </div>

            {/* Quote Card */}
            <div className="p-6 bg-[#0f1612]/60 backdrop-blur-sm border border-emerald-500/20 rounded-2xl">
              <p className="text-sm text-gray-400 leading-relaxed">
                The best technology is invisible, like nature. It just works.
              </p>
              <div className="w-8 h-px bg-emerald-500/40 mt-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Left Side Social Icons */}
      <div className="hidden xl:flex absolute left-12 top-1/2 -translate-y-1/2 flex-col space-y-6">
        <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">
          <GithubIcon className="w-5 h-5" />
        </a>
        <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">
          <LinkedinIcon className="w-5 h-5" />
        </a>
        <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">
          <TwitterIcon className="w-5 h-5" />
        </a>
        <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">
          <Mail className="w-5 h-5" />
        </a>
        <div className="w-px h-12 bg-gradient-to-b from-emerald-500/50 to-transparent mx-auto" />
      </div>

      {/* Bottom Tagline */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <p className="text-xs tracking-[0.4em] text-gray-500">
          "ROOTED IN NATURE. DRIVEN BY INNOVATION."
        </p>
        <div className="flex items-center justify-center space-x-4 mt-4">
          <div className="w-16 h-px bg-emerald-500/30" />
          <LeafIcon className="w-4 h-4 text-emerald-400/60" />
          <div className="w-16 h-px bg-emerald-500/30" />
        </div>
      </div>

      {/* Bottom Right Audio Icon */}
      <div className="hidden xl:block absolute bottom-12 right-12">
        <button className="w-12 h-12 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400/60 hover:text-emerald-400 hover:border-emerald-500/60 transition-all">
          <SignalIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Left Leaf Icon */}
      <div className="hidden xl:block absolute bottom-12 left-12">
        <div className="w-12 h-12 border border-emerald-500/30 rounded-full flex items-center justify-center">
          <LeafIcon className="w-5 h-5 text-emerald-400/60" />
        </div>
      </div>
    </section>
  )
}

// Featured Projects Section
function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProjects() {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('status', 'active')
          .order('created_at', { ascending: false })

        if (error) throw error
        setProjects(data || [])
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const sampleProjects: Project[] = [
    {
      id: '1',
      name: 'Eco Retreat',
      description: 'Sustainable Hotel & Resort',
      subdomain: 'eco-retreat',
      category: 'Hospitality',
      tech_stack: ['React', 'Tailwind'],
      created_at: new Date().toISOString(),
      status: 'active',
    },
    {
      id: '2',
      name: 'NatureFlow',
      description: 'Mindful Living Platform',
      subdomain: 'natureflow',
      category: 'Wellness',
      tech_stack: ['Next.js', 'Framer'],
      created_at: new Date().toISOString(),
      status: 'active',
    },
    {
      id: '3',
      name: 'GreenStack',
      description: 'Eco-Friendly Web Hosting',
      subdomain: 'greenstack',
      category: 'Technology',
      tech_stack: ['React', 'Node.js'],
      created_at: new Date().toISOString(),
      status: 'active',
    },
    {
      id: '4',
      name: 'ZenSpace',
      description: 'Meditation & Wellness App',
      subdomain: 'zenspace',
      category: 'Health',
      tech_stack: ['React Native'],
      created_at: new Date().toISOString(),
      status: 'active',
    },
  ]

  const displayProjects = projects.length > 0 ? projects : sampleProjects

  return (
    <section id="projects" className="py-32 px-6 lg:px-12 bg-[#0a0f0d]">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-16">
          <div className="flex items-center space-x-4">
            <LeafIcon className="w-5 h-5 text-emerald-400/60" />
            <span className="text-xs tracking-[0.3em] text-gray-500">FEATURED PROJECTS</span>
          </div>
          <a href="#" className="flex items-center space-x-2 text-xs tracking-wider text-gray-500 hover:text-emerald-400 transition-colors">
            <span>VIEW ALL PROJECTS</span>
            <ArrowRightIcon className="w-4 h-4" />
          </a>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProjects.map((project) => (
              <div
                key={project.id}
                className="group relative bg-[#0f1612]/60 border border-emerald-500/10 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all duration-500"
              >
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-${
                      ['1441974231531-c6227db76b6e', '1426151309475-d33b47435ad1', '1497366216548-37526070297c', '1445963822885-013e7e7e3f20'][parseInt(project.id) % 4]
                    }?w=600&q=80`}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1612] via-transparent to-transparent opacity-60" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-lg font-medium text-white mb-1">{project.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{project.category}</span>
                    <button className="w-8 h-8 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 hover:bg-emerald-500/20 transition-all">
                      <ArrowRightIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-[#0a0f0d] to-[#0d1410]">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <LeafIcon className="w-5 h-5 text-emerald-400/60" />
              <span className="text-xs tracking-[0.3em] text-gray-500">ABOUT ME</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-light text-white leading-tight">
              Technology that <span className="text-emerald-400">breathes</span> with nature
            </h2>

            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>
                In a world of constant digital noise, I believe in creating experiences that feel 
                as natural as a walk through the forest. Every line of code, every design decision, 
                is guided by the principle that technology should enhance life, not complicate it.
              </p>
              <p>
                With years of experience in full-stack development, I've learned that the most 
                powerful solutions are often the simplest ones – just like nature's designs.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <div className="text-3xl font-light text-emerald-400">50+</div>
                <div className="text-sm text-gray-500 mt-1">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-light text-emerald-400">100%</div>
                <div className="text-sm text-gray-500 mt-1">Client Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800&q=80"
                alt="Forest path"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 p-8 bg-[#0f1612]/90 border border-emerald-500/20 rounded-2xl">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 border border-emerald-500/30 rounded-full flex items-center justify-center">
                  <LeafIcon className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Philosophy</div>
                  <div className="text-white">Rooted in Nature</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Services Section
function ServicesSection() {
  const services = [
    {
      icon: <GlobeIcon className="w-8 h-8" />,
      title: 'Web Development',
      description: 'Custom websites built with modern technologies that perform beautifully.',
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Full-Stack Solutions',
      description: 'End-to-end development from database to frontend interface.',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Performance Optimization',
      description: 'Lightning-fast websites that rank well and convert visitors.',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure Hosting',
      description: 'Reliable, secure hosting with 99.9% uptime guarantee.',
    },
  ]

  return (
    <section id="services" className="py-32 px-6 lg:px-12 bg-[#0a0f0d]">
      <div className="max-w-[1600px] mx-auto">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <LeafIcon className="w-5 h-5 text-emerald-400/60" />
            <span className="text-xs tracking-[0.3em] text-gray-500">SERVICES</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-light text-white">
            What I <span className="text-emerald-400">Offer</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 bg-[#0f1612]/60 border border-emerald-500/10 rounded-2xl hover:border-emerald-500/30 transition-all duration-500"
            >
              <div className="w-16 h-16 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-400/60 group-hover:text-emerald-400 group-hover:border-emerald-500/40 transition-all mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-medium text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Contact form:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-32 px-6 lg:px-12 bg-gradient-to-b from-[#0a0f0d] to-[#0d1410]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <LeafIcon className="w-5 h-5 text-emerald-400/60" />
            <span className="text-xs tracking-[0.3em] text-gray-500">CONTACT</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-light text-white">
            Let's <span className="text-emerald-400">Connect</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-medium text-white mb-6">Get In Touch</h3>
              <div className="space-y-4">
                <a href="mailto:hello@gaganhost.com" className="flex items-center space-x-4 text-gray-400 hover:text-emerald-400 transition-colors">
                  <div className="w-10 h-10 border border-emerald-500/20 rounded-full flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>hello@gaganhost.com</span>
                </a>
              </div>
            </div>

            <div className="p-6 bg-[#0f1612]/60 border border-emerald-500/20 rounded-2xl">
              <p className="text-sm text-gray-400 leading-relaxed">
                Have a project in mind? Let's discuss how we can create something 
                beautiful together that respects both technology and nature.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your Name"
                className="w-full px-6 py-4 bg-[#0f1612]/60 border border-emerald-500/20 rounded-xl focus:outline-none focus:border-emerald-500/40 transition-colors text-white placeholder-gray-500"
                required
              />
            </div>
            <div>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Your Email"
                className="w-full px-6 py-4 bg-[#0f1612]/60 border border-emerald-500/20 rounded-xl focus:outline-none focus:border-emerald-500/40 transition-colors text-white placeholder-gray-500"
                required
              />
            </div>
            <div>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Your Message"
                rows={4}
                className="w-full px-6 py-4 bg-[#0f1612]/60 border border-emerald-500/20 rounded-xl focus:outline-none focus:border-emerald-500/40 transition-colors text-white placeholder-gray-500 resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full px-8 py-4 border border-emerald-500/40 rounded-full text-sm tracking-wider text-emerald-400 hover:bg-emerald-500/10 transition-all flex items-center justify-center space-x-2"
            >
              {submitted ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>MESSAGE SENT</span>
                </>
              ) : (
                <span>SEND MESSAGE</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="py-16 px-6 lg:px-12 bg-[#0a0f0d] border-t border-emerald-500/10">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center lg:items-start">
            <span className="text-xl font-light tracking-[0.3em] text-white">GAGAN</span>
            <span className="text-xs tracking-[0.4em] text-emerald-400/80">CHATUREVEDI</span>
          </div>

          <div className="flex items-center space-x-8">
            <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">
              <GithubIcon className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">
              <TwitterIcon className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Rooted in Nature. Driven by Innovation.
          </p>
        </div>
      </div>
    </footer>
  )
}

// Home Page
function HomePage() {
  return (
    <div>
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

// Login Page (Updated Theme)
function LoginPage() {
  const { signInWithGoogle, user, isAdmin, loading } = useAuth()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (user && !isAdmin) {
      setError('Access denied. Only authorized accounts can access the dashboard.')
    }
  }, [user, isAdmin])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0f0d]">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
      </div>
    )
  }

  if (user && isAdmin) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#0a0f0d]">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80"
          alt="Forest"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f0d] via-[#0a0f0d]/80 to-[#0a0f0d]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex flex-col items-center mb-6">
            <span className="text-2xl font-light tracking-[0.3em] text-white">GAGAN</span>
            <span className="text-xs tracking-[0.4em] text-emerald-400/80">CHATUREVEDI</span>
          </div>
          <h1 className="text-2xl font-light text-white mb-2">Admin Access</h1>
          <p className="text-gray-400">Sign in to access your dashboard</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <span className="text-red-400">{error}</span>
          </div>
        )}

        <div className="p-8 bg-[#0f1612]/80 backdrop-blur-sm border border-emerald-500/20 rounded-2xl">
          <button
            onClick={signInWithGoogle}
            className="w-full flex items-center justify-center space-x-3 px-6 py-4 border border-emerald-500/30 rounded-xl text-emerald-400 hover:bg-emerald-500/10 transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <p className="mt-6 text-sm text-gray-500 text-center">
            Only authorized Google accounts can access the admin dashboard.
          </p>
        </div>
      </div>
    </div>
  )
}

// Dashboard Page (Updated Theme)
function DashboardPage() {
  const { user, isAdmin, signOut, loading: authLoading } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'upload' | 'projects' | 'settings'>('overview')
  const [uploadFile, setUploadFile] = useState<File | null>(null)
  const [projectName, setProjectName] = useState('')
  const [subdomain, setSubdomain] = useState('')
  const [description, setDescription] = useState('')
  const [deploying, setDeploying] = useState(false)
  const [deployStatus, setDeployStatus] = useState<'idle' | 'uploading' | 'processing' | 'complete' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      return
    }
    fetchProjects()
  }, [user, isAdmin, authLoading])

  async function fetchProjects() {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setProjects(data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDeploy() {
    if (!uploadFile || !projectName || !subdomain) {
      setStatusMessage('Please fill in all required fields')
      return
    }

    setDeploying(true)
    setDeployStatus('uploading')
    setStatusMessage('Uploading project files...')

    try {
      const fileExt = uploadFile.name.split('.').pop()
      const fileName = `${subdomain}-${Date.now()}.${fileExt}`
      const filePath = `projects/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('project-files')
        .upload(filePath, uploadFile)

      if (uploadError) throw uploadError

      setDeployStatus('processing')
      setStatusMessage('Processing and deploying...')

      const { error: dbError } = await supabase
        .from('projects')
        .insert({
          name: projectName,
          description: description,
          subdomain: subdomain.toLowerCase(),
          status: 'active',
          tech_stack: ['React', 'Vite'],
          file_path: filePath,
        })

      if (dbError) throw dbError

      setDeployStatus('complete')
      setStatusMessage('Deployment complete!')
      
      setUploadFile(null)
      setProjectName('')
      setSubdomain('')
      setDescription('')
      
      fetchProjects()
    } catch (error) {
      console.error('Deploy error:', error)
      setDeployStatus('error')
      setStatusMessage('Deployment failed. Please try again.')
    } finally {
      setDeploying(false)
      setTimeout(() => {
        setDeployStatus('idle')
        setStatusMessage('')
      }, 3000)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0f0d]">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
      </div>
    )
  }

  if (!user || !isAdmin) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen bg-[#0a0f0d]">
      {/* Dashboard Header */}
      <div className="bg-[#0f1612]/80 backdrop-blur-sm border-b border-emerald-500/10">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex flex-col">
                <span className="text-lg font-light tracking-wider text-white">DASHBOARD</span>
                <span className="text-xs text-gray-500">Welcome back, {user.email}</span>
              </div>
            </div>
            <button
              onClick={signOut}
              className="flex items-center space-x-2 px-4 py-2 border border-emerald-500/30 rounded-full text-xs tracking-wider text-emerald-400 hover:bg-emerald-500/10 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>SIGN OUT</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-2">
              {[
                { id: 'overview', icon: BarChart3, label: 'Overview' },
                { id: 'upload', icon: Upload, label: 'Upload Project' },
                { id: 'projects', icon: Package, label: 'My Projects' },
                { id: 'settings', icon: Settings, label: 'Settings' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as typeof activeTab)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === item.id
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : 'text-gray-400 hover:text-white hover:bg-[#0f1612]/60'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm tracking-wider">{item.label}</span>
                </button>
              ))}
            </nav>

            {/* Quick Stats */}
            <div className="mt-8 p-6 bg-[#0f1612]/60 border border-emerald-500/20 rounded-2xl">
              <h3 className="text-xs tracking-wider text-gray-500 mb-4">QUICK STATS</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Total Projects</span>
                  <span className="text-sm font-medium text-white">{projects.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Active</span>
                  <span className="text-sm font-medium text-emerald-400">
                    {projects.filter(p => p.status === 'active').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">Deploying</span>
                  <span className="text-sm font-medium text-yellow-400">
                    {projects.filter(p => p.status === 'deploying').length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="p-6 bg-[#0f1612]/60 border border-emerald-500/20 rounded-2xl">
                    <Package className="w-8 h-8 text-emerald-400/60 mb-4" />
                    <div className="text-3xl font-light text-white">{projects.length}</div>
                    <div className="text-xs text-gray-500 mt-1 tracking-wider">TOTAL PROJECTS</div>
                  </div>
                  <div className="p-6 bg-[#0f1612]/60 border border-emerald-500/20 rounded-2xl">
                    <CheckCircle className="w-8 h-8 text-emerald-400/60 mb-4" />
                    <div className="text-3xl font-light text-white">
                      {projects.filter(p => p.status === 'active').length}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 tracking-wider">ACTIVE</div>
                  </div>
                  <div className="p-6 bg-[#0f1612]/60 border border-emerald-500/20 rounded-2xl">
                    <GlobeIcon className="w-8 h-8 text-emerald-400/60 mb-4" />
                    <div className="text-3xl font-light text-white">{projects.length}</div>
                    <div className="text-xs text-gray-500 mt-1 tracking-wider">SUBDOMAINS</div>
                  </div>
                </div>

                <div className="p-6 bg-[#0f1612]/60 border border-emerald-500/20 rounded-2xl">
                  <h3 className="text-sm tracking-wider text-gray-500 mb-6">RECENT PROJECTS</h3>
                  {loading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
                    </div>
                  ) : projects.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      <Package className="w-12 h-12 mx-auto mb-4 opacity-30" />
                      <p>No projects yet. Upload your first project!</p>
                      <button
                        onClick={() => setActiveTab('upload')}
                        className="mt-4 px-6 py-3 border border-emerald-500/30 rounded-full text-sm tracking-wider text-emerald-400 hover:bg-emerald-500/10 transition-all"
                      >
                        UPLOAD PROJECT
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {projects.slice(0, 5).map((project) => (
                        <div
                          key={project.id}
                          className="flex items-center justify-between p-4 bg-[#0a0f0d]/60 rounded-xl border border-emerald-500/10"
                        >
                          <div>
                            <h4 className="font-medium text-white">{project.name}</h4>
                            <p className="text-sm text-gray-500">
                              {project.subdomain}.gaganhost.com
                            </p>
                          </div>
                          <span className={`px-3 py-1 text-xs rounded-full ${
                            project.status === 'active'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {project.status.toUpperCase()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Upload Tab */}
            {activeTab === 'upload' && (
              <div className="space-y-6">
                <div className="p-8 bg-[#0f1612]/60 border border-emerald-500/20 rounded-2xl">
                  <h3 className="text-lg font-medium text-white mb-6">Deploy New Project</h3>

                  {deployStatus !== 'idle' && (
                    <div className={`mb-6 p-4 rounded-xl flex items-center space-x-2 ${
                      deployStatus === 'complete'
                        ? 'bg-emerald-500/10 border border-emerald-500/30'
                        : deployStatus === 'error'
                        ? 'bg-red-500/10 border border-red-500/30'
                        : 'bg-emerald-500/10 border border-emerald-500/30'
                    }`}>
                      {deployStatus === 'complete' ? (
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                      ) : deployStatus === 'error' ? (
                        <AlertCircle className="w-5 h-5 text-red-400" />
                      ) : (
                        <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
                      )}
                      <span className={
                        deployStatus === 'complete'
                          ? 'text-emerald-400'
                          : deployStatus === 'error'
                          ? 'text-red-400'
                          : 'text-emerald-400'
                      }>
                        {statusMessage}
                      </span>
                    </div>
                  )}

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs tracking-wider text-gray-500 mb-2">PROJECT NAME *</label>
                      <input
                        type="text"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        placeholder="My Awesome Project"
                        className="w-full px-6 py-4 bg-[#0a0f0d]/60 border border-emerald-500/20 rounded-xl focus:outline-none focus:border-emerald-500/40 transition-colors text-white placeholder-gray-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs tracking-wider text-gray-500 mb-2">SUBDOMAIN *</label>
                      <div className="flex items-center">
                        <input
                          type="text"
                          value={subdomain}
                          onChange={(e) => setSubdomain(e.target.value)}
                          placeholder="myproject"
                          className="flex-1 px-6 py-4 bg-[#0a0f0d]/60 border border-emerald-500/20 rounded-l-xl focus:outline-none focus:border-emerald-500/40 transition-colors text-white placeholder-gray-600"
                        />
                        <span className="px-4 py-4 bg-[#0f1612] border border-l-0 border-emerald-500/20 rounded-r-xl text-gray-500 text-sm">
                          .gaganhost.com
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs tracking-wider text-gray-500 mb-2">DESCRIPTION</label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Brief description of your project..."
                        rows={3}
                        className="w-full px-6 py-4 bg-[#0a0f0d]/60 border border-emerald-500/20 rounded-xl focus:outline-none focus:border-emerald-500/40 transition-colors text-white placeholder-gray-600 resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs tracking-wider text-gray-500 mb-2">PROJECT FILES (ZIP) *</label>
                      <div className="border-2 border-dashed border-emerald-500/20 rounded-xl p-8 text-center hover:border-emerald-500/40 transition-colors">
                        <input
                          type="file"
                          accept=".zip"
                          onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                          className="hidden"
                          id="file-upload"
                        />
                        <label htmlFor="file-upload" className="cursor-pointer">
                          <Upload className="w-12 h-12 mx-auto mb-4 text-gray-500" />
                          {uploadFile ? (
                            <div>
                              <p className="text-white font-medium">{uploadFile.name}</p>
                              <p className="text-sm text-gray-500">
                                {(uploadFile.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                          ) : (
                            <div>
                              <p className="text-gray-400">Drop your ZIP file here or click to browse</p>
                              <p className="text-sm text-gray-500 mt-1">
                                Upload your build output (dist folder zipped)
                              </p>
                            </div>
                          )}
                        </label>
                      </div>
                    </div>

                    <button
                      onClick={handleDeploy}
                      disabled={deploying || !uploadFile || !projectName || !subdomain}
                      className="w-full px-8 py-4 border border-emerald-500/40 rounded-full text-sm tracking-wider text-emerald-400 hover:bg-emerald-500/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {deploying ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>DEPLOYING...</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-5 h-5" />
                          <span>DEPLOY PROJECT</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="p-8 bg-[#0f1612]/60 border border-emerald-500/20 rounded-2xl">
                  <h3 className="text-lg font-medium text-white mb-6">All Projects</h3>

                  {loading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
                    </div>
                  ) : projects.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      <Package className="w-12 h-12 mx-auto mb-4 opacity-30" />
                      <p>No projects found</p>
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {projects.map((project) => (
                        <div
                          key={project.id}
                          className="p-6 bg-[#0a0f0d]/60 rounded-xl border border-emerald-500/10 hover:border-emerald-500/30 transition-all"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h4 className="font-medium text-white text-lg">{project.name}</h4>
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  project.status === 'active'
                                    ? 'bg-emerald-500/20 text-emerald-400'
                                    : project.status === 'deploying'
                                    ? 'bg-yellow-500/20 text-yellow-400'
                                    : 'bg-red-500/20 text-red-400'
                                }`}>
                                  {project.status}
                                </span>
                              </div>
                              <p className="text-gray-400 text-sm mb-2">{project.description}</p>
                              <a
                                href={`https://${project.subdomain}.gaganhost.com`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center space-x-1 text-emerald-400 hover:text-emerald-300 text-sm"
                              >
                                <span>{project.subdomain}.gaganhost.com</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                            <div className="text-right text-sm text-gray-500">
                              <div>
                                {new Date(project.created_at).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="p-8 bg-[#0f1612]/60 border border-emerald-500/20 rounded-2xl">
                  <h3 className="text-lg font-medium text-white mb-6">Account Settings</h3>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm tracking-wider text-gray-500 mb-2">ACCOUNT INFORMATION</h4>
                      <div className="p-4 bg-[#0a0f0d]/60 rounded-xl border border-emerald-500/10">
                        <div className="flex items-center space-x-3 mb-2">
                          <User className="w-5 h-5 text-emerald-400/60" />
                          <span className="text-white">{user?.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Shield className="w-4 h-4 text-emerald-400" />
                          <span className="text-emerald-400 text-sm">ADMIN ACCESS ENABLED</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm tracking-wider text-gray-500 mb-2">PLATFORM INFORMATION</h4>
                      <div className="p-4 bg-[#0a0f0d]/60 rounded-xl border border-emerald-500/10 space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Platform</span>
                          <span className="text-gray-300">GaganHost v1.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Backend</span>
                          <span className="text-gray-300">Supabase</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Hosting</span>
                          <span className="text-gray-300">Vercel Ready</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-emerald-500/10">
                      <button
                        onClick={signOut}
                        className="px-6 py-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-full text-sm tracking-wider hover:bg-red-500/20 transition-all"
                      >
                        SIGN OUT
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0f0d]">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
      </div>
    )
  }

  if (!user || !isAdmin) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#0a0f0d] text-white">
          <Routes>
            <Route path="/" element={<><Navigation /><HomePage /></>} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
