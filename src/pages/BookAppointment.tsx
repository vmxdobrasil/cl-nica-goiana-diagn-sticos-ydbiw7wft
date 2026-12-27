import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import {
  Calendar as CalendarIcon,
  Clock,
  Stethoscope,
  Microscope,
  Info,
  CheckCircle2,
  AlertCircle,
  FileText,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/AuthContext'
import { listServices } from '@/services/services'
import { createAppointment } from '@/services/appointments'
import type { MedicalService } from '@/types'
import { toast } from 'sonner'
import { CLINIC_INFO } from '@/lib/clinic-data'

export default function BookAppointmentPage() {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const preselectedServiceId = searchParams.get('servico')

  const [services, setServices] = useState<MedicalService[]>([])
  const [selectedServiceId, setSelectedServiceId] = useState<string>(preselectedServiceId || '')
  const [date, setDate] = useState<string>('')
  const [timeSlot, setTimeSlot] = useState<string>('')
  const [notes, setNotes] = useState<string>('')
  const [isLoadingServices, setIsLoadingServices] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successData, setSuccessData] = useState<{
    serviceName: string
    date: string
    time: string
  } | null>(null)

  useEffect(() => {
    document.title = 'Agendar Consulta ou Exame | Clínica Goiana'
    async function load() {
      try {
        const data = await listServices()
        setServices(data)
        if (preselectedServiceId && data.some((s) => s.id === preselectedServiceId)) {
          setSelectedServiceId(preselectedServiceId)
        } else if (data.length > 0 && !selectedServiceId) {
          setSelectedServiceId(data[0].id)
        }
      } catch (err) {
        console.error('Erro ao carregar lista de serviços:', err)
      } finally {
        setIsLoadingServices(false)
      }
    }
    load()
  }, [preselectedServiceId])

  // Suggested time slots for appointments
  const availableSlots = [
    '07:00',
    '07:30',
    '08:00',
    '08:30',
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '13:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
    '17:30',
  ]

  // Calculate minimum selectable date (tomorrow)
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDateString = tomorrow.toISOString().split('T')[0]

  const selectedService = services.find((s) => s.id === selectedServiceId)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isAuthenticated) {
      toast.info('Por favor, faça login ou cadastre-se para confirmar sua solicitação.')
      navigate(
        `/login?redirect=/agendar${selectedServiceId ? `?servico=${selectedServiceId}` : ''}`,
      )
      return
    }

    if (!selectedServiceId) {
      toast.error('Selecione uma especialidade ou exame.')
      return
    }

    if (!date) {
      toast.error('Selecione a data desejada.')
      return
    }

    if (!timeSlot) {
      toast.error('Escolha o horário de preferência.')
      return
    }

    setIsSubmitting(true)

    try {
      await createAppointment({
        serviceId: selectedServiceId,
        date,
        time: timeSlot,
        notes,
      })

      setSuccessData({
        serviceName: selectedService?.name || 'Serviço',
        date,
        time: timeSlot,
      })

      toast.success('Solicitação de agendamento enviada com sucesso!')
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Falha ao solicitar agendamento'
      toast.error(`Não foi possível enviar a solicitação: ${msg}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="py-12 lg:py-16 space-y-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Badge
          variant="outline"
          className="border-emerald-600 text-emerald-700 dark:text-emerald-400"
        >
          Agendamento Online
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Solicitar Consulta ou Exame
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Envie sua preferência de serviço, data e horário. Nossa equipe da recepção entrará em
          contato para confirmar o agendamento e passar as recomendações.
        </p>
      </div>

      {/* If Not Authenticated Alert */}
      {!isAuthenticated && !successData && (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Info className="size-5 text-amber-600 shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200">
              Você pode montar sua solicitação agora. Ao clicar em finalizar, direcionamos para
              entrar ou criar sua conta rápida de paciente.
            </p>
          </div>
          <Button
            asChild
            size="sm"
            variant="outline"
            className="border-amber-600 text-amber-800 dark:text-amber-200 bg-white shrink-0"
          >
            <Link to="/login?redirect=/agendar">Já tenho conta (Entrar)</Link>
          </Button>
        </div>
      )}

      {/* Success View */}
      {successData ? (
        <Card className="border-emerald-200 dark:border-emerald-900 shadow-md">
          <CardContent className="p-8 sm:p-12 text-center space-y-6">
            <div className="size-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="size-10" aria-hidden="true" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Solicitação Recebida com Sucesso!
              </h2>
              <p className="text-sm text-muted-foreground">
                Recebemos sua solicitação para <strong>{successData.serviceName}</strong> no dia{' '}
                <strong>{successData.date.split('-').reverse().join('/')}</strong> por volta das{' '}
                <strong>{successData.time}</strong>.
              </p>
            </div>

            {/* What happens next box */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-6 text-left max-w-lg mx-auto border border-border space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Phone className="size-4 text-emerald-600" aria-hidden="true" />
                <span>Próximo passo: confirmação pela recepção</span>
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Conforme as normas da clínica, o agendamento gera uma <strong>solicitação</strong>.
                Nossa equipe ligará ou enviará mensagem via WhatsApp para você (
                {user?.name || user?.email}) nas próximas horas úteis para confirmar a escala do
                médico, o horário exato e as instruções de preparo.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white">
                <Link to="/meus-agendamentos">Ver Meus Agendamentos</Link>
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setSuccessData(null)
                  setDate('')
                  setTimeSlot('')
                  setNotes('')
                }}
              >
                Fazer outra solicitação
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* Form View */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Booking Form */}
          <div className="lg:col-span-8">
            <Card className="border-border shadow-xs">
              <CardHeader>
                <CardTitle className="text-xl">Formulário de Solicitação</CardTitle>
                <CardDescription className="text-xs">
                  Preencha os dados abaixo com sua preferência de atendimento.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Service Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="service-select" className="text-sm font-medium">
                      Especialidade ou Exame{' '}
                      <span aria-hidden="true" className="text-red-500">
                        *
                      </span>
                    </Label>
                    {isLoadingServices ? (
                      <div className="h-10 rounded-md bg-slate-100 dark:bg-slate-800 animate-pulse" />
                    ) : (
                      <Select
                        value={selectedServiceId}
                        onValueChange={(val) => setSelectedServiceId(val)}
                      >
                        <SelectTrigger id="service-select" className="w-full">
                          <SelectValue placeholder="Selecione o serviço desejado" />
                        </SelectTrigger>
                        <SelectContent className="max-h-72">
                          <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase">
                            Consultas Médicas
                          </div>
                          {services
                            .filter((s) => s.type === 'consulta')
                            .map((service) => (
                              <SelectItem key={service.id} value={service.id}>
                                {service.name} ({service.duration})
                              </SelectItem>
                            ))}

                          <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase mt-2">
                            Exames Diagnósticos
                          </div>
                          {services
                            .filter((s) => s.type === 'exame')
                            .map((service) => (
                              <SelectItem key={service.id} value={service.id}>
                                {service.name} ({service.duration})
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    )}
                  </div>

                  {/* Date and Time Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="appointment-date" className="text-sm font-medium">
                        Data desejada{' '}
                        <span aria-hidden="true" className="text-red-500">
                          *
                        </span>
                      </Label>
                      <Input
                        id="appointment-date"
                        type="date"
                        min={minDateString}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="w-full"
                      />
                      <p className="text-[11px] text-muted-foreground">
                        Atendimento de Seg a Sáb (exceto feriados).
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="appointment-time" className="text-sm font-medium">
                        Horário de preferência{' '}
                        <span aria-hidden="true" className="text-red-500">
                          *
                        </span>
                      </Label>
                      <Select value={timeSlot} onValueChange={(val) => setTimeSlot(val)}>
                        <SelectTrigger id="appointment-time">
                          <SelectValue placeholder="Selecione um horário" />
                        </SelectTrigger>
                        <SelectContent className="max-h-60">
                          {availableSlots.map((slot) => (
                            <SelectItem key={slot} value={slot}>
                              {slot} horas
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-[11px] text-muted-foreground">
                        Sujeito à confirmação final de escala médica.
                      </p>
                    </div>
                  </div>

                  {/* Notes / Special Instructions */}
                  <div className="space-y-2">
                    <Label htmlFor="appointment-notes" className="text-sm font-medium">
                      Observações ou queixa principal (opcional)
                    </Label>
                    <Textarea
                      id="appointment-notes"
                      rows={3}
                      placeholder="Ex: Primeira consulta cardiológica, trago exames anteriores; ou prefiro atendimento no período da manhã..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold h-12 text-base shadow-sm"
                    >
                      {isSubmitting
                        ? 'Enviando solicitação...'
                        : isAuthenticated
                          ? 'Enviar Solicitação de Agendamento'
                          : 'Avançar para Identificação / Login'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Information / Selected Service Summary */}
          <div className="lg:col-span-4 space-y-6">
            {selectedService ? (
              <Card className="border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <span className="size-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                      {selectedService.type === 'consulta' ? (
                        <Stethoscope className="size-5" aria-hidden="true" />
                      ) : (
                        <Microscope className="size-5" aria-hidden="true" />
                      )}
                    </span>
                    <Badge variant="secondary" className="capitalize">
                      {selectedService.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-bold mt-2">{selectedService.name}</CardTitle>
                  <CardDescription className="text-xs flex items-center gap-1.5 mt-0.5">
                    <Clock className="size-3.5" aria-hidden="true" />
                    <span>Duração: {selectedService.duration}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pt-0 text-xs">
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedService.description}
                  </p>

                  {selectedService.preparation && (
                    <div className="rounded-lg bg-slate-50 dark:bg-slate-900 p-3 border border-border/80 space-y-1">
                      <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-1">
                        <FileText className="size-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Preparo necessário:</span>
                      </div>
                      <p className="text-muted-foreground leading-normal">
                        {selectedService.preparation}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : null}

            {/* Premise Reminder Box */}
            <div className="rounded-xl border border-border bg-slate-50 dark:bg-slate-900/60 p-5 space-y-3 text-xs">
              <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <ShieldCheck className="size-4 text-emerald-600" aria-hidden="true" />
                <span>Como funciona a confirmação</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Para garantir sua comodidade e a compatibilidade clínica de cada procedimento, a
                solicitação gerada pelo portal é checada por nossos atendentes antes da reserva
                definitiva do consultório ou sala de exames.
              </p>
              <div className="pt-1 text-slate-700 dark:text-slate-300">
                <span className="font-medium">Telefone de contato:</span> {CLINIC_INFO.phone}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
