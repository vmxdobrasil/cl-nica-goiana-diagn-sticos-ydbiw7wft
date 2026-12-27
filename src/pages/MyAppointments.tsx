import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Calendar,
  Clock,
  Stethoscope,
  Microscope,
  AlertCircle,
  CheckCircle2,
  XCircle,
  FileText,
  Plus,
  RefreshCw,
  Phone,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { useAuth } from '@/contexts/AuthContext'
import { listMyAppointments, cancelAppointment } from '@/services/appointments'
import type { Appointment } from '@/types'
import { toast } from 'sonner'
import { CLINIC_INFO } from '@/lib/clinic-data'

export default function MyAppointmentsPage() {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [cancellingId, setCancellingId] = useState<string | null>(null)
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)
  const [selectedForCancel, setSelectedForCancel] = useState<Appointment | null>(null)

  useEffect(() => {
    document.title = 'Meus Agendamentos | Clínica Goiana'
    if (!isAuthenticated) {
      navigate('/login?redirect=/meus-agendamentos', { replace: true })
      return
    }
    loadData()
  }, [isAuthenticated, navigate])

  async function loadData() {
    setLoading(true)
    try {
      const data = await listMyAppointments()
      setAppointments(data)
    } catch (err) {
      console.error('Erro ao carregar agendamentos:', err)
      toast.error('Não foi possível carregar seus agendamentos.')
    } finally {
      setLoading(false)
    }
  }

  const handleOpenCancelDialog = (appointment: Appointment) => {
    setSelectedForCancel(appointment)
    setConfirmDialogOpen(true)
  }

  const handleConfirmCancel = async () => {
    if (!selectedForCancel) return
    const id = selectedForCancel.id
    setCancellingId(id)

    try {
      await cancelAppointment(id)
      toast.success('Solicitação cancelada com sucesso.')
      // Update local state
      setAppointments((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: 'cancelado' } : app)),
      )
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Falha ao cancelar agendamento'
      toast.error(`Erro ao cancelar: ${msg}`)
    } finally {
      setCancellingId(null)
      setConfirmDialogOpen(false)
      setSelectedForCancel(null)
    }
  }

  return (
    <div className="py-12 lg:py-16 space-y-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <Badge
            variant="outline"
            className="border-emerald-600 text-emerald-700 dark:text-emerald-400"
          >
            Área do Paciente
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Meus Agendamentos
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Acompanhe o status das suas solicitações e consulte orientações para suas consultas e
            exames.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={loadData}
            disabled={loading}
            aria-label="Atualizar lista de agendamentos"
            className="flex items-center gap-1.5"
          >
            <RefreshCw className={`size-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Atualizar</span>
          </Button>

          <Button asChild size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
            <Link to="/agendar" className="flex items-center gap-1.5">
              <Plus className="size-4" aria-hidden="true" />
              <span>Novo Agendamento</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Patient greeting badge */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'P'}
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">
              Paciente: {user?.name || user?.email}
            </p>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>
        </div>

        <div className="text-xs text-muted-foreground flex items-center gap-1">
          <Phone className="size-3.5 text-emerald-600" aria-hidden="true" />
          <span>Dúvidas por telefone: {CLINIC_INFO.phone}</span>
        </div>
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : appointments.length === 0 ? (
        <Card className="border-border text-center py-12">
          <CardContent className="space-y-4">
            <div className="size-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-muted-foreground">
              <Calendar className="size-6" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Nenhum agendamento encontrado
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
                Você ainda não solicitou consultas ou exames na Clínica Goiana.
              </p>
            </div>
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white">
              <Link to="/agendar">Fazer Minha Primeira Solicitação</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4" role="list">
          {appointments.map((appointment) => {
            const isCancelled = appointment.status === 'cancelado'
            const service = appointment.expand?.service

            return (
              <Card
                key={appointment.id}
                className={`transition-all border ${
                  isCancelled
                    ? 'opacity-70 bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800'
                    : 'border-border hover:shadow-xs'
                }`}
              >
                <CardHeader className="pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`size-10 rounded-lg flex items-center justify-center shrink-0 ${
                        isCancelled
                          ? 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                          : service?.type === 'exame'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                      }`}
                    >
                      {service?.type === 'exame' ? (
                        <Microscope className="size-5" aria-hidden="true" />
                      ) : (
                        <Stethoscope className="size-5" aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <CardTitle className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {service?.name || 'Procedimento Médico'}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        Código de solicitação: <span className="font-mono">{appointment.id}</span>
                      </CardDescription>
                    </div>
                  </div>

                  <div>
                    {isCancelled ? (
                      <Badge variant="destructive" className="flex items-center gap-1 font-normal">
                        <XCircle className="size-3" aria-hidden="true" />
                        <span>Cancelado</span>
                      </Badge>
                    ) : (
                      <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 hover:bg-amber-100 border-0 flex items-center gap-1 font-medium">
                        <Clock className="size-3" aria-hidden="true" />
                        <span>Solicitado (Aguardando contato)</span>
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-lg border border-border/80">
                    <div>
                      <span className="text-muted-foreground block text-[11px]">
                        Data Solicitada
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                        <Calendar className="size-3.5 text-emerald-600" aria-hidden="true" />
                        {appointment.date.split('-').reverse().join('/')}
                      </span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block text-[11px]">
                        Horário Preferencial
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                        <Clock className="size-3.5 text-emerald-600" aria-hidden="true" />
                        {appointment.time} horas
                      </span>
                    </div>

                    <div>
                      <span className="text-muted-foreground block text-[11px]">
                        Tipo de Atendimento
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white capitalize mt-0.5 block">
                        {service?.type || 'Consulta / Exame'}
                      </span>
                    </div>
                  </div>

                  {appointment.notes && (
                    <div className="text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-950 p-2.5 rounded border border-border/60">
                      <strong className="text-foreground">Observação enviada:</strong>{' '}
                      {appointment.notes}
                    </div>
                  )}

                  {service?.preparation && !isCancelled && (
                    <div className="text-xs text-emerald-900 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/30 p-2.5 rounded border border-emerald-200 dark:border-emerald-900 flex items-start gap-2">
                      <FileText
                        className="size-4 text-emerald-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <strong>Instruções de preparo:</strong> {service.preparation}
                      </div>
                    </div>
                  )}

                  {/* Actions row */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-muted-foreground">
                      {isCancelled
                        ? 'Este agendamento foi cancelado e o horário liberado na clínica.'
                        : 'A recepção entrará em contato para confirmar a disponibilidade final do médico.'}
                    </p>

                    {!isCancelled && (
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        disabled={cancellingId === appointment.id}
                        onClick={() => handleOpenCancelDialog(appointment)}
                        className="text-xs h-8 px-3"
                      >
                        {cancellingId === appointment.id ? 'Cancelando...' : 'Cancelar Solicitação'}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Confirmation Dialog for Cancellation */}
      <AlertDialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deseja cancelar esta solicitação?</AlertDialogTitle>
            <AlertDialogDescription>
              Você está cancelando a solicitação para{' '}
              <strong>{selectedForCancel?.expand?.service?.name || 'este procedimento'}</strong> no
              dia <strong>{selectedForCancel?.date.split('-').reverse().join('/')}</strong> às{' '}
              <strong>{selectedForCancel?.time}</strong>. Esta ação não poderá ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Voltar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmCancel}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Sim, Cancelar Solicitação
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
