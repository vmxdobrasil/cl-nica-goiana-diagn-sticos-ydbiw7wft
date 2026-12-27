/// <reference path="../pb_data/types.d.ts" />
/**
 * Consulta de máquina da Equipe Bônus — GOIANA 360.
 *
 * POR QUE EXISTE (27/12): os agentes são hospedados no Skip Cloud e só são
 * alcançáveis por `$ai.agent(slug).chat()` de dentro de um hook. A tela
 * /admin/equipe-bonus do Skip exigiria login no navegador, e a revisão da
 * jornada é feita por mim, por rota. Esta rota é a porta de máquina.
 *
 * SEGURANÇA: exige o header `x-equipe-token` igual ao secret
 * `EQUIPE_CONSULTA_TOKEN`. Sem token → 401. Sem o secret configurado → 503
 * (falha fechada, nunca aberta).
 *
 * ESCOPO DE HOOK (armadilha conhecida do PocketBase v0.36): cada arquivo roda
 * em VM própria e topo de arquivo NÃO é visível dentro do callback. Por isso
 * tudo o que o handler precisa é declarado com `$` (global) ou repetido dentro
 * do callback.
 */
routerAdd(
  'POST',
  '/backend/v1/equipe-bonus/consultar',
  (e) => {
    const esperado = $secrets.get('EQUIPE_CONSULTA_TOKEN')
    if (!esperado) {
      return e.json(503, { erro: 'consulta_nao_configurada' })
    }
    if ((e.request.header.get('x-equipe-token') || '') !== esperado) {
      return e.json(401, { erro: 'token_invalido' })
    }

    const body = e.requestInfo().body || {}
    const slug = String(body.slug || '').trim()
    const mensagem = String(body.mensagem || '').trim()
    if (!slug || !mensagem) {
      return e.json(400, { erro: 'slug_e_mensagem_obrigatorios' })
    }

    const AGENTES = [
      'jornada-paciente',
      'jornada-recepcao',
      'jornada-radiologista',
      'jornada-solicitante',
      'jornada-faturista',
      'jornada-gestor',
      'acessibilidade-lgpd',
      'coordenador-clinica-goiana',
    ]
    if (AGENTES.indexOf(slug) === -1) {
      return e.json(404, { erro: 'agente_desconhecido', disponiveis: AGENTES })
    }

    // $ai.agent(slug).chat() exige um user_id estável: usa o dono do projeto.
    let userId = ''
    try {
      const users = $app.findRecordsByFilter('users', '', 'created', 1, 0)
      if (users.length) userId = users[0].id
    } catch (err) {
      userId = ''
    }
    if (!userId) {
      return e.json(409, { erro: 'sem_usuario_para_identidade' })
    }

    try {
      const res = $ai.agent(slug).chat({
        user_id: userId,
        message: mensagem,
      })
      return e.json(200, { slug: slug, resposta: res.content || '' })
    } catch (err) {
      return e.json(502, { erro: 'falha_no_agente', detalhe: String(err) })
    }
  },
  $apis.requireRecordAuth(),
)
