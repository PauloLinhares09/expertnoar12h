# Integração na página host

## Sandbox do iframe

No host, use:

```html
sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
```

- `allow-scripts` — countdown e CTA
- `allow-same-origin` — carregar `html` e assets locais
- `allow-popups` — fallback se o parent não tratar `postMessage`
- `allow-forms` — algumas LPs embutidas

Não use `allow-top-navigation` a menos que você aceite o anúncio redirecionar o site inteiro sem o listener.

## Eventos `postMessage`

O viewer envia mensagens para `window.parent`. O host deve validar `ev.data.type` (e, em produção, `ev.origin` se o iframe for same-origin com o viewer).

### Fechar

```json
{ "type": "ads-module:closed", "version": "1.1.0" }
```

Ação típica: `iframe.hidden = true`.

### Clique (CTA ou mídia)

```json
{
  "type": "ads-module:click",
  "version": "1.1.0",
  "url": "https://play.google.com/store/apps/...",
  "targetOpen": "external"
}
```

| `targetOpen` | Ação recomendada no host |
|--------------|---------------------------|
| `same` | `window.location.href = url` |
| `external` | `window.open(url, '_blank', 'noopener,noreferrer')` |

Se o host **não** implementar o listener, o viewer tenta `window.open` (external) ou `top.location` (same) — pode falhar dentro de `sandbox`.

## Fluxo recomendado

```text
Usuário vê anúncio → CTA ou mídia
  → viewer postMessage ads-module:click
  → host abre URL (same ou external)
Usuário fecha → ads-module:closed → host esconde iframe
```

## Segurança

- Hardcode apenas URLs confiáveis em `targetUrl`.
- Para links externos de loja, prefira `targetOpen=external`.
- Não passe dados sensíveis na query string do iframe (URLs ficam visíveis no HTML).