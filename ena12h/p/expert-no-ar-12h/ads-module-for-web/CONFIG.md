# CONFIG — query string do viewer.html

Todos os parâmetros vão na URL do iframe: `viewer.html?...`

Documentação ampliada: [`documentation/CONFIG-REFERENCE.md`](documentation/CONFIG-REFERENCE.md).

## Obrigatórios

| Parâmetro | Descrição |
|-----------|-----------|
| `mediaType` | `image` \| `video` \| `html` \| `iframe` |
| `mediaSrc` | Caminho ou URL do criativo |
| `targetUrl` | Destino do clique (CTA e mídia) |

## Destino do clique

| Parâmetro | Default | Descrição |
|-----------|---------|-----------|
| `targetOpen` | **`same`** | `same` = mesma aba; `external` = nova aba (lojas) |
| `ctaLabel` | `Abrir` | Botão verde inferior |
| `clickMedia` | `true` | Clique na imagem/vídeo abre `targetUrl` |

## Countdown / fechar / vídeo / locale

Ver [CONFIG-REFERENCE.md](documentation/CONFIG-REFERENCE.md).

## postMessage

- `ads-module:closed` — usuário fechou
- `ads-module:click` — `{ url, targetOpen }` — ver [HOST-INTEGRATION.md](documentation/HOST-INTEGRATION.md)

## Catálogo

Paths prontos em `catalog/manifest.json` (incluem `targetUrl` / `targetOpen`).