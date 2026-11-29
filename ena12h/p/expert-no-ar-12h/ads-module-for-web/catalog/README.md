# catalog — banco hardcoded de criativos

Pasta de **referência estática** (sem API). Cada subpasta guarda um tipo de mídia suportado.

```text
catalog/
  manifest.json    # índice fixo — copie mediaSrc, targetUrl, targetOpen para o iframe
  banner/          # imagens PNG / JPEG
  html/            # fragmentos HTML (same-origin no viewer)
  video/           # MP4 curto
```

## Itens padrão

| id | Tipo | Arquivo |
|----|------|---------|
| `banner-default` | image | `banner/sample-banner.jpg` |
| `html-default` | html | `html/sample-promo.html` |
| `video-default` | video | `video/sample-ads-module.mp4` |

Demo interativa: [`../samples/catalog-showcase.html`](../samples/catalog-showcase.html).

Paths em `mediaSrc` são relativos a `viewer.html` na raiz de `dist/`.