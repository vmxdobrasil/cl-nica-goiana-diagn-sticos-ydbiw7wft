import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Heart,
  Award,
  Users,
  Target,
  Sparkles,
  Building2,
  Calendar,
  CheckCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CLINIC_INFO } from '@/lib/clinic-data'

export default function AboutPage() {
  useEffect(() => {
    document.title = 'Sobre a Clínica | Clínica Goiana Medicina e Diagnósticos'
  }, [])

  return (
    <div className="py-12 lg:py-16 space-y-16 lg:space-y-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Intro Header */}
      <div className="max-w-3xl space-y-4">
        <Badge
          variant="outline"
          className="border-emerald-600 text-emerald-700 dark:text-emerald-400"
        >
          Nossa História e Valores
        </Badge>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          Cuidado que transforma vidas no coração de Goiás.
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          A Clínica Goiana de Diagnósticos atua em São Luís de Montes Belos como
          estabelecimento de apoio diagnóstico (SADT isolado), reunindo exames de imagem e
          laboratoriais em um só endereço.
        </p>
      </div>

      {/* Grid: History and Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Trajetória
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Uma referência em diagnóstico no oeste goiano
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            A Clínica Goiana de Diagnósticos é uma referência em Medicina Diagnóstica no município de São Luís de Montes Belos e região. Ao longo dos anos, consolidou-se como referência
            em Ressonância Magnética, Tomografia Computadorizada, Ultrassonografia,
            Mamografia, Raio X, Oftalmologia, Consultas e outras especialidades.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            Nosso compromisso é com a qualidade diagnóstica e com o tempo de resposta ao paciente
            e ao médico solicitante.
          </p>
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border">
              <p className="text-2xl font-bold text-emerald-600">15</p>
              <p className="text-xs text-muted-foreground mt-1">
                Modalidades de exame
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border">
              <p className="text-2xl font-bold text-emerald-600">15</p>
              <p className="text-xs text-muted-foreground mt-1">
                Profissionais de saúde
              </p>
            </div>
          </div>
        </div>

        {/* Structure highlights */}
        <div className="space-y-4 bg-slate-50 dark:bg-slate-900/60 p-6 sm:p-8 rounded-2xl border border-border">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
              <Building2 className="size-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Nossa Estrutura Física
              </h2>
              <p className="text-xs text-muted-foreground">Projetada para o seu bem-estar</p>
            </div>
          </div>

          <ul className="space-y-3 pt-2 text-sm text-slate-600 dark:text-slate-300" role="list">
            <li className="flex items-start gap-2.5">
              <CheckCircle className="size-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Salas de exame</strong> organizadas por modalidade, com circulação separada
                entre recepção e área técnica.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="size-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Ala de Diagnóstico por Imagem</strong> com isolamento acústico e
                equipamentos digitais de última geração.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="size-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Posto de Coleta Laboratorial</strong> rápido, com sala especial de coleta
                infantil e lanche desjejum pós-exame.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="size-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Acessibilidade plena:</strong> rampas, elevadores adaptados e sanitários
                para pessoas com deficiência ou mobilidade reduzida.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="size-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Estacionamento</strong> na região central de São Luís de Montes Belos.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Mission, Vision & Values */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Pilares que guiam nosso atendimento diário
          </h2>
          <p className="text-sm text-muted-foreground">
            A ética médica e o respeito irrestrito a cada indivíduo são as diretrizes de cada
            conduta na Clínica Goiana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-border">
            <CardContent className="pt-6 space-y-3">
              <div className="size-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Target className="size-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Missão</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Prestar assistência médica preventiva, diagnóstica e curativa com máxima acurácia
                técnica, promovendo saúde, longevidade e acolhimento humanizado para a população
                goiana.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6 space-y-3">
              <div className="size-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Sparkles className="size-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Visão</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Ser o centro médico ambulatorial de referência no Centro-Oeste, reconhecido pela
                excelência em diagnósticos, pontualidade no atendimento e confiança mútua entre
                equipe e pacientes.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6 space-y-3">
              <div className="size-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Heart className="size-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Valores</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Ética inegociável, transparência clínica, empatia e calor no acolhimento, inovação
                científica contínua e compromisso socioambiental em todas as nossas operações.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Clinical Leadership & Doctors note */}
      <div className="rounded-2xl bg-slate-900 text-white p-8 lg:p-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <Badge className="bg-emerald-600 text-white hover:bg-emerald-600">
              Corpo Clínico Integrado
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Especialistas dedicados à medicina baseada em evidências
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Nossa equipe médica é composta por profissionais com títulos de especialista
              reconhecidos pela Associação Médica Brasileira (AMB) e pelo Conselho Regional de
              Medicina de Goiás (CRM-GO). Participamos ativamente de congressos, pesquisas e
              atualizações científicas constantes.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
            <Button
              asChild
              size="lg"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-md"
            >
              <Link to="/agendar" className="flex items-center gap-2">
                <Calendar className="size-5" aria-hidden="true" />
                <span>Agendar com Nossos Médicos</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
