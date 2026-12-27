import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  CheckCircle2,
  Stethoscope,
  Microscope,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Award,
  Users,
  ArrowRight,
  HeartPulse,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CLINIC_INFO } from '@/lib/clinic-data'
import { listServices } from '@/services/services'
import type { MedicalService } from '@/types'

export default function Index() {
  const [featuredServices, setFeaturedServices] = useState<MedicalService[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title =
      'Clínica Goiana Medicina e Diagnósticos | Consultas e Exames em São Luís de Montes Belos'
    async function loadData() {
      try {
        const all = await listServices()
        // Highlight 6 top services (mix of consults and exams)
        setFeaturedServices(all.slice(0, 6))
      } catch (err) {
        console.error('Erro ao carregar serviços:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  return (
    <div className="space-y-16 lg:space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-background dark:from-emerald-950/20 dark:via-background dark:to-background border-b border-border/40 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs font-semibold tracking-wide border border-emerald-200 dark:border-emerald-800">
                <HeartPulse className="size-4 text-emerald-600" aria-hidden="true" />
                <span>Tradição e Inovação Médica em {CLINIC_INFO.address.city}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Cuidado humanizado e diagnósticos de alta precisão para você e sua família.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Reunimos corpo clínico renomado em mais de 15 especialidades médicas e um parque
                tecnológico completo de imagem e análises clínicas no Setor Oeste.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base px-8 h-12 shadow-md shadow-emerald-600/25"
                >
                  <Link to="/agendar" className="flex items-center gap-2">
                    <Calendar className="size-5" aria-hidden="true" />
                    <span>Agendar Consulta ou Exame</span>
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-slate-300 dark:border-slate-700 text-base h-12"
                >
                  <Link to="/servicos">Conhecer Todos os Serviços</Link>
                </Button>
              </div>

              {/* Highlights pills */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-border/80 text-left">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Confirmação rápida por telefone
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Equipamentos modernos de imagem
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-5 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Fácil estacionamento no Setor Oeste
                  </span>
                </div>
              </div>
            </div>

            {/* Right Card / Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-emerald-100 dark:border-emerald-950 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-6">
                <div className="space-y-2">
                  <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
                    Atendimento Ágil
                  </Badge>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Como funciona seu agendamento:
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <span className="size-7 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-bold text-sm flex items-center justify-center shrink-0">
                      1
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Escolha o serviço e a data
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Selecione a especialidade médica ou exame e sugira o melhor turno para você.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="size-7 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-bold text-sm flex items-center justify-center shrink-0">
                      2
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Nossa equipe entra em contato
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Confirmamos o horário exato e passamos as orientações de preparo por ligação
                        ou WhatsApp.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="size-7 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-bold text-sm flex items-center justify-center shrink-0">
                      3
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        Compareça com tranquilidade
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Ambiente acolhedor, pontualidade e médicos dedicados à sua saúde.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-border">
                  <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Dúvidas imediatas?</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {CLINIC_INFO.whatsapp}
                      </p>
                    </div>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="text-emerald-700 border-emerald-300 hover:bg-emerald-50"
                    >
                      <a
                        href={`https://wa.me/${CLINIC_INFO.whatsappClean}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-slate-900 text-white p-8 lg:p-12 shadow-lg">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            {CLINIC_INFO.stats.map((stat, idx) => (
              <div key={idx} className="pt-4 lg:pt-0 first:pt-0 px-4 space-y-1">
                <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight">
                  {stat.number}
                </p>
                <p className="text-xs sm:text-sm text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <Badge
              variant="outline"
              className="border-emerald-600 text-emerald-700 dark:text-emerald-400"
            >
              Especialidades e Exames
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Serviços em Destaque
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Conheça as principais especialidades médicas e exames de diagnóstico por imagem e
              laboratoriais oferecidos na Clínica Goiana.
            </p>
          </div>

          <Button asChild variant="outline" className="border-slate-300 shrink-0">
            <Link to="/servicos" className="flex items-center gap-2">
              <span>Ver Catálogo Completo</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-48 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <Card
                key={service.id}
                className="hover:shadow-md transition-shadow border-border flex flex-col justify-between"
              >
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="size-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                      {service.type === 'consulta' ? (
                        <Stethoscope className="size-5" aria-hidden="true" />
                      ) : (
                        <Microscope className="size-5" aria-hidden="true" />
                      )}
                    </span>
                    <Badge
                      className={
                        service.type === 'consulta'
                          ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-0'
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-0'
                      }
                    >
                      {service.type === 'consulta' ? 'Consulta Médica' : 'Exame Diagnóstico'}
                    </Badge>
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">
                      {service.name}
                    </CardTitle>
                    <CardDescription className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                      <Clock className="size-3.5" aria-hidden="true" />
                      <span>Duração média: {service.duration}</span>
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>
                  <Button
                    asChild
                    size="sm"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    <Link to={`/agendar?servico=${service.id}`}>Solicitar Agendamento</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Differentials / Institutional pitch */}
      <section className="bg-slate-50 dark:bg-slate-900/40 py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Por que escolher a Clínica Goiana?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Compromisso com a sua saúde através de tecnologia diagnóstica e acolhimento
              humanizado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-border shadow-xs space-y-3">
              <div className="size-12 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Users className="size-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Corpo Clínico Integrado
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Médicos especialistas formados nos principais centros do país, garantindo
                diagnósticos alinhados e condutas terapêuticas atualizadas.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-border shadow-xs space-y-3">
              <div className="size-12 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Award className="size-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Parque Tecnológico Próprio
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Equipamentos digitais de ultrassom com Doppler, ressonância, tomografia e radiologia
                de baixa radiação para resultados nítidos e seguros.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-border shadow-xs space-y-3">
              <div className="size-12 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Localização Nobre e Acessível
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Instalações modernas e climatizadas no Setor Oeste, com acessibilidade plena e fácil
                acesso por transporte ou veículo particular.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact & Map preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-emerald-800 text-white p-8 lg:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Precisa agendar uma consulta ou tirar dúvidas sobre exames?
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
              Nossa central telefônica e equipe de recepção estão prontas para atender você e
              orientar sobre coberturas, convênios e valores particulares.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-emerald-100 pt-2">
              <span className="flex items-center gap-1.5">
                <Phone className="size-4" aria-hidden="true" />
                <span>{CLINIC_INFO.phone}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden="true" />
                <span>
                  {CLINIC_INFO.address.street}, {CLINIC_INFO.address.neighborhood}
                </span>
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <Button
              asChild
              size="lg"
              className="bg-white text-emerald-900 hover:bg-emerald-50 font-semibold shadow-sm"
            >
              <Link to="/agendar">Agendar Agora</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/50 text-white hover:bg-white/10"
            >
              <Link to="/contato">Ver Todas as Formas de Contato</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
