import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation, Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Activity,
  Phone,
  Clock,
  MapPin,
  Menu,
  X,
  User,
  Calendar,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { CLINIC_INFO } from '@/lib/clinic-data'
import { useAuth } from '@/contexts/AuthContext'

export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
    setMobileMenuOpen(false)
  }, [pathname])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Sobre a Clínica', path: '/sobre' },
    { name: 'Contato', path: '/contato' },
  ]

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground selection:bg-emerald-100 selection:text-emerald-900">
      {/* Skip link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-emerald-700 focus:text-white focus:px-4 focus:py-2 focus:ring-2 focus:ring-ring shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      {/* Top Banner with phone and hours */}
      <div className="bg-slate-900 text-slate-100 text-xs sm:text-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="size-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>
                {CLINIC_INFO.address.city}, {CLINIC_INFO.address.neighborhood}
              </span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-300">
              <Clock className="size-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>Seg à Sex: 07h às 18h | Sáb: 07h às 12h</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href={`tel:${CLINIC_INFO.phone.replace(/\D/g, '')}`}
              className="flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Phone className="size-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span className="font-medium">{CLINIC_INFO.phone}</span>
            </a>
            <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsappClean}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span>WhatsApp: {CLINIC_INFO.whatsapp}</span>
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg p-1"
            >
              <div className="size-11 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
                <Activity className="size-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                  Clínica Goiana
                </span>
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                  Medicina & Diagnósticos
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Navegação Principal" className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              {isAuthenticated && (
                <NavLink
                  to="/meus-agendamentos"
                  className={({ isActive }) =>
                    `px-3.5 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-1.5 ${
                      isActive
                        ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  <Calendar className="size-4" aria-hidden="true" />
                  <span>Meus Agendamentos</span>
                </NavLink>
              )}
            </nav>

            {/* User actions / CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="border-slate-300 dark:border-slate-700 flex items-center gap-2 max-w-[200px]"
                    >
                      <User className="size-4 text-emerald-600" aria-hidden="true" />
                      <span className="truncate">{user?.name || user?.email.split('@')[0]}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none text-slate-900 dark:text-white">
                          {user?.name || 'Paciente'}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link
                        to="/meus-agendamentos"
                        className="cursor-pointer flex items-center gap-2"
                      >
                        <Calendar className="size-4 text-emerald-600" aria-hidden="true" />
                        <span>Meus Agendamentos</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/agendar" className="cursor-pointer flex items-center gap-2">
                        <Stethoscope className="size-4 text-emerald-600" aria-hidden="true" />
                        <span>Nova Solicitação</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-red-600 dark:text-red-400 cursor-pointer flex items-center gap-2"
                    >
                      <LogOut className="size-4" aria-hidden="true" />
                      <span>Sair da conta</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button variant="ghost" asChild className="text-slate-700 dark:text-slate-200">
                  <Link to="/login">Entrar</Link>
                </Button>
              )}

              <Button
                asChild
                className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm font-medium px-5"
              >
                <Link to="/agendar" className="flex items-center gap-2">
                  <Calendar className="size-4" aria-hidden="true" />
                  <span>Agendar</span>
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                asChild
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3 sm:hidden"
              >
                <Link to="/agendar">Agendar</Link>
              </Button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              >
                {mobileMenuOpen ? (
                  <X className="size-6" aria-hidden="true" />
                ) : (
                  <Menu className="size-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-white dark:bg-slate-950 px-4 pt-3 pb-6 space-y-3">
            <nav aria-label="Menu móvel" className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-md text-base font-medium flex items-center justify-between ${
                      isActive
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 font-semibold'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <ChevronRight className="size-4 opacity-50" aria-hidden="true" />
                </NavLink>
              ))}

              {isAuthenticated && (
                <NavLink
                  to="/meus-agendamentos"
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-md text-base font-medium flex items-center justify-between ${
                      isActive
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 font-semibold'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="size-4 text-emerald-600" aria-hidden="true" />
                    <span>Meus Agendamentos</span>
                  </span>
                  <ChevronRight className="size-4 opacity-50" aria-hidden="true" />
                </NavLink>
              )}
            </nav>

            <div className="pt-3 border-t border-border flex flex-col gap-2">
              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="px-3 py-2 rounded-md bg-slate-50 dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200 flex items-center justify-between">
                    <span className="truncate font-medium">{user?.name || user?.email}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLogout}
                      className="text-red-600 dark:text-red-400 h-8 px-2"
                    >
                      <LogOut className="size-4 mr-1" aria-hidden="true" />
                      Sair
                    </Button>
                  </div>
                  <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Link to="/agendar">Nova Solicitação de Agendamento</Link>
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" asChild className="w-full">
                    <Link to="/login">Entrar</Link>
                  </Button>
                  <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Link to="/login?tab=register">Cadastrar</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content Landmark */}
      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Col 1: Clinic Overview */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="size-9 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                  <Activity className="size-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-base font-bold text-white">Clínica Goiana</span>
                  <span className="text-xs text-emerald-400 font-medium">
                    Medicina & Diagnósticos
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Referência em Goiás em atendimento humanizado, corpo clínico renomado e
                infraestrutura tecnológica de ponta para diagnósticos precisos e consultas
                especializadas.
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="size-4 text-emerald-400" aria-hidden="true" />
                <span>Responsável Técnico: Dr. Carlos Eduardo CRM-GO 12.458</span>
              </div>
            </div>

            {/* Col 2: Navigation Links */}
            <div>
              <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Navegação Rápida
              </h2>
              <ul className="space-y-2.5 text-sm" role="list">
                <li>
                  <Link to="/" className="text-slate-400 hover:text-white transition-colors">
                    Início
                  </Link>
                </li>
                <li>
                  <Link
                    to="/servicos"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Especialidades e Exames
                  </Link>
                </li>
                <li>
                  <Link to="/agendar" className="text-slate-400 hover:text-white transition-colors">
                    Agendamento Online
                  </Link>
                </li>
                <li>
                  <Link to="/sobre" className="text-slate-400 hover:text-white transition-colors">
                    Sobre a Clínica e Corpo Clínico
                  </Link>
                </li>
                <li>
                  <Link to="/contato" className="text-slate-400 hover:text-white transition-colors">
                    Contato e Localização
                  </Link>
                </li>
                <li>
                  <Link
                    to="/meus-agendamentos"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Acompanhar Solicitações
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Hours & Phone */}
            <div>
              <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Horários de Atendimento
              </h2>
              <div className="space-y-3 text-sm text-slate-400">
                {CLINIC_INFO.openingHours.map((item, idx) => (
                  <div key={idx} className="border-b border-slate-800 pb-2">
                    <p className="font-medium text-slate-300">{item.days}</p>
                    <p className="text-emerald-400 text-xs mt-0.5">{item.hours}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-2">
                <p className="text-xs text-slate-400">Central de Atendimento Telefônico:</p>
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\D/g, '')}`}
                  className="text-lg font-bold text-white hover:text-emerald-400 transition-colors"
                >
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>

            {/* Col 4: Location & WhatsApp */}
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Unidade Setor Oeste
              </h2>
              <address className="not-italic text-sm text-slate-400 space-y-1">
                <p className="font-medium text-slate-300">{CLINIC_INFO.address.street}</p>
                <p>{CLINIC_INFO.address.complement}</p>
                <p>
                  {CLINIC_INFO.address.neighborhood} — {CLINIC_INFO.address.city}/
                  {CLINIC_INFO.address.state}
                </p>
                <p className="text-xs text-slate-400">CEP: {CLINIC_INFO.address.zipCode}</p>
              </address>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors"
                >
                  <span>Chamar no WhatsApp</span>
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. Todos os direitos reservados.
            </p>
            <p>
              {CLINIC_INFO.address.city} — {CLINIC_INFO.address.state} | Registro CRM-GO e
              Vigilância Sanitária
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
