/**
 * Vai no começo de cada tela da prévia e roda antes do Next.
 *
 * O Next pede coisas ao servidor com o fetch. No Pages não há servidor para responder, então este
 * arquivo entra na frente do fetch e resolve os dois pedidos do Next no próprio navegador.
 */
{
  const realFetch = window.fetch;

  window.fetch = async (url, options) => {
    const headers = new Headers(options?.headers);

    // Uma action que não veio junto com a página. A resposta tem o formato do ActionResult, e a tela
    // mostra a mensagem.
    if (headers.has("next-action")) {
      const result = { ok: false, message: "Esta parte ainda não funciona na prévia." };
      return new Response(`0:{"a":"$@1"}\n1:${JSON.stringify(result)}\n`, {
        headers: { "content-type": "text/x-component" },
      });
    }

    // Uma troca de tela. O Next pediria só o pedaço que muda. Aqui, o navegador abre a tela inteira.
    if (headers.has("rsc")) {
      const isPrefetch =
        headers.has("next-router-prefetch") || headers.has("next-router-segment-prefetch");
      if (!isPrefetch) {
        const page = new URL(url, window.location.href);
        page.searchParams.delete("_rsc");
        window.location.assign(page);
      }
      // Não responde nunca: ou o Next só estava se adiantando, ou a tela já vai mudar.
      return new Promise(() => {});
    }

    return realFetch(url, options);
  };
}
