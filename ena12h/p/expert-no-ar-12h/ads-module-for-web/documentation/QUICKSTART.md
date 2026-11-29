# Quickstart — colocar na sua landing HTML

## 1. Copiar arquivos

Descompacte o zip (ou copie a pasta `dist/`) para o mesmo site da sua LP, por exemplo:

```text
minha-lp/
  index.html
  ads-module-for-web/
    viewer.html
    viewer.js
    viewer.css
    host-snippet.css
    catalog/          # opcional — criativos de exemplo
```

## 2. CSS do host

No `<head>` da sua página:

```html
<link rel="stylesheet" href="./ads-module-for-web/host-snippet.css">
```

## 3. Iframe (config na URL)

**Obrigatório** na query string do `viewer.html`:

- `mediaType` — `image` | `video` | `html` | `iframe`
- `mediaSrc` — caminho ou URL do criativo (relativo à pasta do `viewer.html`)
- `targetUrl` — para onde o clique leva (checkout, loja, deep link, outra página **do mesmo site**)

**Padrão importante:** `targetOpen=same` (mesma aba / mesma janela). Use `targetOpen=external` para App Store, Play Store, Hotmart, etc.

Exemplo completo:

```html
<iframe
  id="promo-ad"
  class="ads-module-for-web"
  hidden
  src="./ads-module-for-web/viewer.html?closeAfter=30&amp;mediaType=image&amp;mediaSrc=catalog/banner/sample-banner.jpg&amp;targetUrl=https%3A%2F%2Fplay.google.com%2Fstore&amp;targetOpen=external&amp;ctaLabel=Baixar%20no%20Google%20Play&amp;countdownLabel=Fechar%20em%20%7Bs%7D%20s&amp;closeLabel=Fechar"
  title="Anúncio"
  allow="autoplay; fullscreen"
  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
></iframe>
```

## 4. Abrir o anúncio

```html
<button type="button" onclick="document.getElementById('promo-ad').hidden = false">
  Ver oferta
</button>
```

## 5. Listener recomendado no host

O iframe usa `sandbox` — cliques externos e navegação são mais confiáveis com este script na **página host** (copie uma vez):

```html
<script>
  window.addEventListener('message', function (ev) {
    if (!ev.data || typeof ev.data.type !== 'string') return;
    if (ev.data.type === 'ads-module:closed') {
      var ad = document.getElementById('promo-ad');
      if (ad) ad.hidden = true;
    }
    if (ev.data.type === 'ads-module:click') {
      var url = ev.data.url;
      if (!url) return;
      if (ev.data.targetOpen === 'external') {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = url;
      }
    }
  });
</script>
```

Detalhes: [HOST-INTEGRATION.md](HOST-INTEGRATION.md).

## Atalho: wizard

Abra `ads-module-for-web/tools/setup-wizard.html` no navegador, preencha os campos (incluindo **URL de destino** e **abrir em**), e cole o HTML gerado.

## Same page vs loja externa

| Objetivo | `targetUrl` | `targetOpen` |
|----------|-------------|--------------|
| Ir para outra página **do seu site** | `/checkout.html` ou URL completa do mesmo domínio | `same` (padrão) |
| Play / App Store / link Hotmart | URL `https://...` da loja | `external` |