# Contatos do aplicativo

A equipe recebe pedidos de ajuda, solicitações de exclusão e contatos gerais em **suporte@presentedealegria.app**. O endereço vem de `supportEmail` em `shared/seo.ts`. Não há outro endereço geral divulgado. A liderança de segmento continua responsável por orientar os voluntários sobre cadastro, privacidade e documentos.

- [Suporte e contato](https://presentedealegria.app/support/) também atende pelo atalho `/contact/`.
- [Privacidade](https://presentedealegria.app/privacy/) preserva a rota antiga `/#/privacidade`.
- [Exclusão de conta](https://presentedealegria.app/delete-account/) abre um pedido por e-mail. A equipe deve avaliar a solicitação. A página não remove registros.

## Autenticação

Use o modelo `supabase/templates/magic-link.html` em Auth → Email Templates → Magic Link. Preserve `{{ .Token }}`. Para atualizar o contato, confira o HTML independente, o destinatário do link e o texto do e-mail. Nunca solicite um código de acesso por e-mail.

No provedor de envio, confirme a autorização para o domínio exato antes de ativar o remetente Presente de Alegria <suporte@presentedealegria.app>. Use o mesmo endereço para respostas. O recebimento continua pelo iCloud. A publicação do site pelo Cloudflare Pages não atualiza o Supabase Auth.

Rode `npm run check` com Node 24. Verifique os atalhos em uma prévia e teste a cópia do endereço sem enviar mensagens reais.
