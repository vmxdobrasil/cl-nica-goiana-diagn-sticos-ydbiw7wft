import { useEffect, useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Navigation,
  Send,
  CheckCircle2,
  Building,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { toast } from 'sonner'
import { CLINIC_INFO } from '@/lib/clinic-data'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.title = 'Contato e Localização em São Luís de Montes Belos | Clínica Goiana'
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Institutional contact form demonstration (informing patient)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      toast.success('Mensagem enviada com sucesso! Responderemos em breve.')
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      })
    }, 600)
  }

  return (
    <div className="py-12 lg:py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Page Title */}
      <div className="max-w-3xl space-y-4">
        <Badge
          variant="outline"
          className="border-emerald-600 text-emerald-700 dark:text-emerald-400"
        >
          Canais de Atendimento
        </Badge>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Entre em contato com a Clínica Goiana
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          Estamos à disposição para esclarecer dúvidas sobre consultas, exames diagnósticos, valores
          particulares, preparo de procedimentos e localização em São Luís de Montes Belos.
        </p>
      </div>

      {/* Main Grid: Contact details cards & map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Info Cards Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card: Telefone e WhatsApp */}
          <Card className="border-border">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="size-11 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                  <Phone className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Atendimento Telefônico
                  </h2>
                  <p className="text-xs text-muted-foreground">Central de marcação e informações</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Telefone Fixo:</p>
                  <a
                    href={`tel:${CLINIC_INFO.phone.replace(/\D/g, '')}`}
                    className="text-lg font-bold text-slate-900 dark:text-white hover:text-emerald-600 transition-colors"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium">
                    WhatsApp Oficial da Clínica:
                  </p>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappClean}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1.5"
                  >
                    <span>{CLINIC_INFO.whatsapp}</span>
                    <span className="text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                      Conversar
                    </span>
                  </a>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-medium">E-mail Institucional:</p>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="text-sm text-slate-700 dark:text-slate-300 hover:text-emerald-600 transition-colors"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card: Endereço & Localização */}
          <Card className="border-border">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="size-11 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                  <MapPin className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Endereço da Unidade
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {CLINIC_INFO.address.neighborhood} — {CLINIC_INFO.address.city} /{' '}
                    {CLINIC_INFO.address.state}
                  </p>
                </div>
              </div>

              <address className="not-italic text-sm text-slate-600 dark:text-slate-300 space-y-1 pt-1">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {CLINIC_INFO.address.street}
                </p>
                <p>{CLINIC_INFO.address.complement}</p>
                <p>
                  {CLINIC_INFO.address.neighborhood} — {CLINIC_INFO.address.city}/
                  {CLINIC_INFO.address.state}
                </p>
                <p className="text-xs text-muted-foreground">CEP: {CLINIC_INFO.address.zipCode}</p>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium pt-1">
                  Ponto de referência: {CLINIC_INFO.address.reference}
                </p>
              </address>

              <div className="pt-2">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="w-full border-slate-300 dark:border-slate-700"
                >
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC_INFO.address.street + ' - ' + CLINIC_INFO.address.neighborhood + ', ' + CLINIC_INFO.address.city + ' - ' + CLINIC_INFO.address.state)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <Navigation className="size-4 text-emerald-600" aria-hidden="true" />
                    <span>Abrir no Google Maps</span>
                    <span className="sr-only">(abre em nova aba)</span>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Card: Horários */}
          <Card className="border-border">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="size-11 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                  <Clock className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Horário de Atendimento
                  </h2>
                  <p className="text-xs text-muted-foreground">Recepção, consultas e coleta</p>
                </div>
              </div>

              <div className="space-y-2 pt-2 text-sm">
                {CLINIC_INFO.openingHours.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-1 border-b border-border/60 last:border-b-0"
                  >
                    <span className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
                      {item.days}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white text-xs sm:text-sm">
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map Interactive Representation + Direct Message Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Visual Map / Location Box */}
          <div className="rounded-2xl border border-border overflow-hidden bg-slate-100 dark:bg-slate-900 shadow-xs">
            <div className="bg-slate-800 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Building className="size-5 text-emerald-400" aria-hidden="true" />
                <span className="font-semibold text-sm">
                  {CLINIC_INFO.address.street} — {CLINIC_INFO.address.neighborhood}
                </span>
              </div>
              <span className="text-xs text-slate-300">
                {CLINIC_INFO.address.city} — {CLINIC_INFO.address.state}
              </span>
            </div>

            {/* Embedded Accessible Google Map */}
            <div className="relative aspect-video w-full bg-slate-200 dark:bg-slate-800">
              <iframe
                title="Localização da Clínica Goiana no Setor Oeste de Goiânia"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15286.75892582885!2d-49.273574!3d-16.68535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ef16e04d09325%3A0x6e297fc93bfca7ea!2sSetor%20Oeste%2C%20Goi%C3%A2nia%20-%20GO!5e0!3m2!1spt-BR!2sbr!4v1714000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[300px]"
              />
            </div>

            <div className="p-4 bg-white dark:bg-slate-950 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
              <span>📍 {CLINIC_INFO.address.street}, Setor Oeste — Goiânia</span>
              <a
                href="https://maps.google.com/?q=Av.+Rep%C3%BAblica+do+L%C3%ADbano,+1450+-+Setor+Oeste,+Goi%C3%A2nia+-+GO"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
              >
                Como chegar (Waze / Google Maps)
              </a>
            </div>
          </div>

          {/* Quick Contact Form */}
          <Card className="border-border">
            <CardContent className="p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <MessageSquare className="size-5 text-emerald-600" aria-hidden="true" />
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    Envie uma mensagem
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Preencha os campos abaixo com sua dúvida ou solicitação. Retornamos no mesmo dia
                  útil.
                </p>
              </div>

              {submitted ? (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-6 text-center space-y-3">
                  <CheckCircle2 className="size-10 text-emerald-600 mx-auto" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-200">
                    Mensagem recebida com sucesso!
                  </h3>
                  <p className="text-sm text-emerald-700 dark:text-emerald-300 max-w-md mx-auto">
                    Nossa equipe de recepção entrará em contato via telefone ou WhatsApp em horário
                    comercial.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 border-emerald-600 text-emerald-800 dark:text-emerald-200"
                  >
                    Enviar outra mensagem
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-name">
                        Nome completo{' '}
                        <span aria-hidden="true" className="text-red-500">
                          *
                        </span>
                      </Label>
                      <Input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ex: Maria dos Santos"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-phone">
                        Telefone / WhatsApp{' '}
                        <span aria-hidden="true" className="text-red-500">
                          *
                        </span>
                      </Label>
                      <Input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(62) 90000-0000"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-email">
                        E-mail{' '}
                        <span aria-hidden="true" className="text-red-500">
                          *
                        </span>
                      </Label>
                      <Input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="seuemail@exemplo.com"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-subject">
                        Assunto{' '}
                        <span aria-hidden="true" className="text-red-500">
                          *
                        </span>
                      </Label>
                      <Input
                        id="contact-subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Ex: Dúvida sobre preparo de exame"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-message">
                      Mensagem{' '}
                      <span aria-hidden="true" className="text-red-500">
                        *
                      </span>
                    </Label>
                    <Textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Descreva sua dúvida, especialidade ou procedimento de interesse..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
                  >
                    {isSubmitting ? (
                      'Enviando mensagem...'
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="size-4" aria-hidden="true" />
                        <span>Enviar Mensagem</span>
                      </span>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
