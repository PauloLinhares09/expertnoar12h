# Referência de configuração (query string)

Todos os parâmetros vão na URL do iframe:

`viewer.html?closeAfter=30&mediaType=image&mediaSrc=...&targetUrl=...`

Valores com espaços ou `&` devem usar `encodeURIComponent`.

## Obrigatórios

Sem estes campos o viewer mostra erro e desativa o CTA.

| Parâmetro | Valores | Descrição |
|-----------|---------|-----------|
| `mediaType` | `image`, `video`, `html`, `iframe` | Tipo do criativo no corpo |
| `mediaSrc` | string (path ou URL) | Arquivo exibido; paths relativos ao `viewer.html` |
| `targetUrl` | string (path ou URL) | Destino ao clicar no botão verde **ou** na mídia (se `clickMedia=true`) |

## Destino do clique (obrigatório na prática)

| Parâmetro | Valores | Default | Descrição |
|-----------|---------|---------|-----------|
| `targetOpen` | `same`, `external` | **`same`** | `same` = mesma aba (página do site). `external` = nova aba (lojas, download de app) |
| `ctaLabel` | string | `Abrir` (pt) / `Open` (en) | Texto do botão principal na barra inferior |
| `clickMedia` | `true`, `false` | `true` | Toque/clique na imagem ou vídeo também dispara `targetUrl` |

## Countdown e fechar

| Parâmetro | Default | Descrição |
|-----------|---------|-----------|
| `closeAfter` | `30` | Segundos até liberar fechar (0–120) |
| `showCountdown` | `true` | Mostra texto com `{s}` |
| `countdownLabel` | `Fechar em {s} s` | Template do contador |
| `closeStyle` | `both` | `x`, `label`, `both` |
| `closeLabel` | `Fechar` | Texto do botão fechar |

## Mídia (vídeo)

| Parâmetro | Default | Descrição |
|-----------|---------|-----------|
| `videoAutoplay` | `true` | Autoplay mudo |
| `videoControls` | `false` | Controles nativos |

## Aparência

| Parâmetro | Default | Descrição |
|-----------|---------|-----------|
| `overlayColor` | `#000000` | Fundo do viewer |
| `locale` | `pt` | `pt` ou `en` (mensagens de erro) |

## Exemplo — mesma página

```text
targetUrl=/minha-lp/oferta.html
targetOpen=same
ctaLabel=Ver oferta
```

## Exemplo — Play Store (externo)

```text
targetUrl=https://play.google.com/store/apps/details?id=com.example.app
targetOpen=external
ctaLabel=Instalar app
```

## Catálogo hardcoded

Itens prontos em `catalog/manifest.json` já incluem `targetUrl` e `targetOpen` de exemplo.