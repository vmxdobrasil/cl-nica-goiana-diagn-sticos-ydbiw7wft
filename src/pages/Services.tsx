import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Stethoscope,
  Microscope,
  Clock,
  Search,
  Calendar,
  AlertCircle,
  FileText,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { listServices } from '@/services/services'
import type { MedicalService, ServiceType } from '@/types'

export default function ServicesPage() {
  const [services, setServices] = useState<MedicalService[]>([])
  const [filteredServices, setFilteredServices] = useState<MedicalService[]>([])
  const [activeTab, setActiveTab] = useState<'todos' | ServiceType>('todos')
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = 'Serviços, Consultas e Exames | Clínica Goiana'
    async function load() {
      try {
        const data = await listServices()
        setServices(data)
        setFilteredServices(data)
      } catch (err) {
        console.error('Erro ao carregar catálogo de serviços:', err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  useEffect(() => {
    let result = services

    if (activeTab !== 'todos') {
      result = result.filter((s) => s.type === activeTab)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          (s.preparation && s.preparation.toLowerCase().includes(q)),
      )
    }

    setFilteredServices(result)
  }, [activeTab, searchQuery, services])

  const consultCount = services.filter((s) => s.type === 'consulta').length
  const examCount = services.filter((s) => s.type === 'exame').length

  return (
    <div className="py-10 lg:py-16 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="space-y-4 max-w-3xl">
        <Badge
          variant="outline"
          className="border-emerald-600 text-emerald-700 dark:text-emerald-400"
        >
          Catálogo Médico Completo
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Especialidades e Exames
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Navegue pelas especialidades clínicas e pelos exames diagnósticos disponíveis na Clínica
          Goiana. Cada procedimento conta com orientações claras e equipe especializada.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-border">
        {/* Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as 'todos' | ServiceType)}
          className="w-full md:w-auto"
        >
          <TabsList className="grid grid-cols-3 w-full md:w-auto">
            <TabsTrigger value="todos">Todos ({services.length})</TabsTrigger>
            <TabsTrigger value="consulta">Consultas ({consultCount})</TabsTrigger>
            <TabsTrigger value="exame">Exames ({examCount})</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder="Buscar por nome ou exame..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-white dark:bg-slate-950"
            aria-label="Buscar especialidade ou exame"
          />
        </div>
      </div>

      {/* Listing Content */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-60 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="text-center py-16 border rounded-2xl bg-white dark:bg-slate-900 space-y-4">
          <AlertCircle className="size-10 text-muted-foreground mx-auto" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Nenhum serviço encontrado
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Não encontramos resultados para &quot;{searchQuery}&quot;. Tente outros termos ou
              limpe o campo de busca.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery('')
              setActiveTab('todos')
            }}
          >
            Limpar filtros
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <Card
              key={service.id}
              className="flex flex-col justify-between hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors shadow-xs"
            >
              <CardHeader className="space-y-3 pb-3">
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
                    <span>Duração aproximada: {service.duration}</span>
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pt-0">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {service.description}
                </p>

                {service.preparation && (
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-3 text-xs text-slate-700 dark:text-slate-300 border border-border/60 space-y-1">
                    <div className="font-semibold flex items-center gap-1 text-slate-900 dark:text-white">
                      <FileText className="size-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Preparo / Recomendações:</span>
                    </div>
                    <p className="leading-normal">{service.preparation}</p>
                  </div>
                )}

                <div className="pt-2">
                  <Button
                    asChild
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
                  >
                    <Link
                      to={`/agendar?servico=${service.id}`}
                      className="flex items-center justify-center gap-2"
                    >
                      <Calendar className="size-4" aria-hidden="true" />
                      <span>Agendar {service.type === 'consulta' ? 'Consulta' : 'Exame'}</span>
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Helpful banner */}
      <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-200">
            Não encontrou o procedimento que procura?
          </h2>
          <p className="text-sm text-emerald-700 dark:text-emerald-300 max-w-xl">
            Realizamos parcerias com laboratórios e profissionais de outras especialidades em São
            Luís de Montes Belos e região. Fale com a nossa recepção para verificar a
            disponibilidade.
          </p>
        </div>
        <Button
          asChild
          variant="outline"
          className="border-emerald-600 text-emerald-800 dark:text-emerald-200 bg-white dark:bg-slate-950 shrink-0"
        >
          <Link to="/contato">Falar com Atendimento</Link>
        </Button>
      </div>
    </div>
  )
}
