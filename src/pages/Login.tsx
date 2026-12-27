import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  Activity,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'sonner'

const loginSchema = z.object({
  email: z.string().email('Informe um e-mail válido no formato nome@exemplo.com'),
  password: z.string().min(8, 'A senha deve conter no mínimo 8 caracteres'),
})

const registerSchema = z
  .object({
    name: z.string().min(3, 'Informe seu nome completo'),
    email: z.string().email('Informe um e-mail válido no formato nome@exemplo.com'),
    password: z.string().min(8, 'A senha deve ter no mínimo 8 caracteres'),
    passwordConfirm: z.string().min(8, 'Confirme a mesma senha'),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: 'As senhas digitadas não coincidem',
    path: ['passwordConfirm'],
  })

type LoginFormValues = z.infer<typeof loginSchema>
type RegisterFormValues = z.infer<typeof registerSchema>

export default function LoginPage() {
  const [searchParams] = useSearchParams()
  const initialTab = searchParams.get('tab') === 'register' ? 'register' : 'login'
  const redirectPath = searchParams.get('redirect') || '/agendar'
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialTab)

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const { login, register, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    document.title =
      activeTab === 'login' ? 'Entrar | Clínica Goiana' : 'Criar Conta | Clínica Goiana'
    if (isAuthenticated) {
      navigate(redirectPath, { replace: true })
    }
  }, [isAuthenticated, navigate, redirectPath, activeTab])

  // Login form
  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: '',
    },
  })

  // Register form
  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      passwordConfirm: '',
    },
  })

  const onLoginSubmit = async (values: LoginFormValues) => {
    setServerError(null)
    try {
      await login(values.email, values.password)
      toast.success('Login realizado com sucesso! Bem-vindo(a).')
      navigate(redirectPath, { replace: true })
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : 'Credenciais inválidas. Verifique e-mail e senha.'
      setServerError('E-mail ou senha incorretos. Verifique suas credenciais e tente novamente.')
      toast.error('Não foi possível entrar. Verifique os dados informados.')
    }
  }

  const onRegisterSubmit = async (values: RegisterFormValues) => {
    setServerError(null)
    try {
      await register(values.name, values.email, values.password)
      toast.success('Conta criada com sucesso! Você já está autenticado.')
      navigate(redirectPath, { replace: true })
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Erro ao cadastrar'
      if (
        errorMsg.includes('already') ||
        errorMsg.includes('unique') ||
        errorMsg.includes('email')
      ) {
        setServerError(
          'Este endereço de e-mail já possui cadastro. Faça login ou use outro e-mail.',
        )
      } else {
        setServerError('Erro ao criar conta. Verifique os dados ou tente novamente.')
      }
      toast.error('Não foi possível criar sua conta.')
    }
  }

  return (
    <div className="py-12 lg:py-20 flex items-center justify-center min-h-[calc(100dvh-12rem)] px-4">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-slate-900 dark:text-white group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg p-1"
          >
            <div className="size-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md">
              <Activity className="size-5" aria-hidden="true" />
            </div>
            <span className="font-bold text-xl tracking-tight">Clínica Goiana</span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {activeTab === 'login' ? 'Acesse o Portal do Paciente' : 'Crie sua conta de paciente'}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            {activeTab === 'login'
              ? 'Entre com seu e-mail e senha para agendar e gerenciar suas consultas.'
              : 'Cadastre-se rapidamente para solicitar agendamentos de consultas e exames.'}
          </p>
        </div>

        <Card className="border-border shadow-md">
          <CardHeader className="pb-4">
            <Tabs
              value={activeTab}
              onValueChange={(val) => {
                setActiveTab(val as 'login' | 'register')
                setServerError(null)
              }}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Entrar</TabsTrigger>
                <TabsTrigger value="register">Cadastrar</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>

          <CardContent className="space-y-4">
            {serverError && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs sm:text-sm text-red-700 dark:text-red-300 flex items-start gap-2.5"
              >
                <AlertCircle className="size-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{serverError}</span>
              </div>
            )}

            {/* TAB: LOGIN */}
            {activeTab === 'login' ? (
              <Form {...loginForm}>
                <form
                  noValidate
                  onSubmit={(e) =>
                    loginForm.formState.isSubmitting
                      ? e.preventDefault()
                      : loginForm.handleSubmit(onLoginSubmit)(e)
                  }
                  className="space-y-4"
                >
                  <FormField
                    control={loginForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          E-mail{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail
                              className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                              aria-hidden="true"
                            />
                            <Input
                              type="email"
                              autoComplete="username"
                              placeholder="seuemail@exemplo.com"
                              className="pl-9"
                              required
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Senha{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <div className="relative">
                          <Lock
                            className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                          <FormControl>
                            <Input
                              type={showPassword ? 'text' : 'password'}
                              autoComplete="current-password"
                              placeholder="Digite sua senha"
                              className="pl-9 pr-10"
                              required
                              {...field}
                            />
                          </FormControl>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full w-10 text-muted-foreground hover:text-foreground"
                            aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                            aria-pressed={showPassword}
                            onClick={() => setShowPassword((prev) => !prev)}
                          >
                            {showPassword ? (
                              <EyeOff className="size-4" aria-hidden="true" />
                            ) : (
                              <Eye className="size-4" aria-hidden="true" />
                            )}
                          </Button>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    aria-disabled={loginForm.formState.isSubmitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium h-11"
                  >
                    {loginForm.formState.isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        <span>Entrando...</span>
                      </span>
                    ) : (
                      'Entrar na Minha Conta'
                    )}
                  </Button>
                </form>
              </Form>
            ) : (
              /* TAB: REGISTER */
              <Form {...registerForm}>
                <form
                  noValidate
                  onSubmit={(e) =>
                    registerForm.formState.isSubmitting
                      ? e.preventDefault()
                      : registerForm.handleSubmit(onRegisterSubmit)(e)
                  }
                  className="space-y-4"
                >
                  <FormField
                    control={registerForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Nome completo{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User
                              className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                              aria-hidden="true"
                            />
                            <Input
                              type="text"
                              autoComplete="name"
                              placeholder="Seu nome completo"
                              className="pl-9"
                              required
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={registerForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          E-mail{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail
                              className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                              aria-hidden="true"
                            />
                            <Input
                              type="email"
                              autoComplete="username"
                              placeholder="seuemail@exemplo.com"
                              className="pl-9"
                              required
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={registerForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Senha de acesso{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <div className="relative">
                          <Lock
                            className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                          <FormControl>
                            <Input
                              type={showPassword ? 'text' : 'password'}
                              autoComplete="new-password"
                              placeholder="Mínimo de 8 caracteres"
                              className="pl-9 pr-10"
                              required
                              {...field}
                            />
                          </FormControl>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full w-10 text-muted-foreground hover:text-foreground"
                            aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                            aria-pressed={showPassword}
                            onClick={() => setShowPassword((prev) => !prev)}
                          >
                            {showPassword ? (
                              <EyeOff className="size-4" aria-hidden="true" />
                            ) : (
                              <Eye className="size-4" aria-hidden="true" />
                            )}
                          </Button>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={registerForm.control}
                    name="passwordConfirm"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Confirmar senha{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <div className="relative">
                          <Lock
                            className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            aria-hidden="true"
                          />
                          <FormControl>
                            <Input
                              type={showConfirmPassword ? 'text' : 'password'}
                              autoComplete="new-password"
                              placeholder="Repita sua senha"
                              className="pl-9 pr-10"
                              required
                              {...field}
                            />
                          </FormControl>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full w-10 text-muted-foreground hover:text-foreground"
                            aria-label={
                              showConfirmPassword
                                ? 'Ocultar confirmação de senha'
                                : 'Exibir confirmação de senha'
                            }
                            aria-pressed={showConfirmPassword}
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="size-4" aria-hidden="true" />
                            ) : (
                              <Eye className="size-4" aria-hidden="true" />
                            )}
                          </Button>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    aria-disabled={registerForm.formState.isSubmitting}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium h-11"
                  >
                    {registerForm.formState.isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        <span>Cadastrando...</span>
                      </span>
                    ) : (
                      'Criar Conta de Paciente'
                    )}
                  </Button>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>

        {/* Security & Support Note */}
        <div className="text-center text-xs text-muted-foreground space-y-1">
          <p>Ao acessar você concorda com o sigilo médico e as diretrizes da LGPD em saúde.</p>
          <p>
            Precisa de auxílio no cadastro? Telefone:{' '}
            <strong className="text-foreground">(62) 3214-5500</strong>
          </p>
        </div>
      </div>
    </div>
  )
}
