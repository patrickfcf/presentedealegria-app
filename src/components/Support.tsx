import { useState } from "react";
import { supportEmail } from "../../shared/seo";

export function Support({ deletion = false }: { deletion?: boolean }) {
  const [notice, setNotice] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(supportEmail);
      setNotice("E-mail copiado.");
    } catch {
      setNotice("Selecione o endereço acima e copie manualmente.");
    }
  }
  const subject = deletion
    ? "Solicitação de exclusão de conta"
    : "Suporte ao aplicativo";
  return (
    <section className="support">
      <h1>{deletion ? "Solicitar exclusão de conta" : "Como podemos ajudar?"}</h1>
      <p className="intro">
        {deletion
          ? "Escreva do e-mail cadastrado e informe que deseja excluir sua conta. A equipe vai orientar você sobre o acesso e os dados vinculados à ONG."
          : "Fale com a equipe do Presente de Alegria sobre o aplicativo, seu acesso ou a participação nas ações da ONG."}
      </p>
      <div className="card">
        <a
          className="primary"
          href={`mailto:${supportEmail}?subject=${encodeURIComponent(subject)}`}
        >
          {deletion ? "Solicitar por e-mail" : "Falar com o suporte"}
        </a>
        <div className="support-address">
          <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          <button type="button" className="secondary" onClick={copyEmail}>
            Copiar e-mail
          </button>
        </div>
        <p className="small" role="status">
          {notice}
        </p>
        <p className="notice">
          Não envie códigos de acesso, CPF, assinaturas ou relatórios por e-mail.
        </p>
      </div>
      {deletion ? (
        <p>
          O envio da solicitação não exclui a conta automaticamente. Para dúvidas
          sobre a retenção de documentos, consulte a{" "}
          <a href="/privacy/">página de privacidade</a> e procure a liderança do seu
          segmento.
        </p>
      ) : (
        <>
          <h2>Perguntas frequentes</h2>
          <details>
            <summary>Não recebi meu código. O que faço?</summary>
            <p>
              Confira o e-mail cadastrado e a pasta de spam. Aguarde um minuto antes
              de pedir outro código. Se o problema continuar, confirme seu cadastro
              com a liderança do segmento.
            </p>
          </details>
          <details>
            <summary>Como instalo o aplicativo?</summary>
            <p>
              Abra o <a href="/instalar/">guia de instalação</a> no celular e siga os
              passos para iPhone ou Android.
            </p>
          </details>
          <details>
            <summary>Como corrijo meus dados ou excluo o acesso?</summary>
            <p>
              Para corrigir o cadastro, fale com a liderança do seu segmento. Você
              também pode{" "}
              <a href="/delete-account/">solicitar a exclusão da conta</a>.
            </p>
          </details>
        </>
      )}
      <a className="support-home" href="/">
        Voltar ao início
      </a>
    </section>
  );
}
