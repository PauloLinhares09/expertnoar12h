/* global URLSearchParams */
(function () {
  'use strict';

  var ADS_MODULE_VERSION = '1.1.2';

  var STRINGS = {
    pt: {
      missingMedia: 'Configure mediaType e mediaSrc na URL.',
      missingTarget: 'Configure targetUrl na URL (destino do clique).',
      invalidType: 'mediaType inválido.',
      invalidTargetOpen: 'targetOpen deve ser same ou external.',
      htmlCors:
        'Não foi possível carregar HTML: use arquivo na mesma origem (mesmo domínio/pasta).',
      htmlFail: 'Falha ao carregar o HTML do anúncio.',
      iframeBlocked:
        'Esta página não pode ser exibida aqui (X-Frame-Options ou CSP). Use imagem ou vídeo local.',
      closeReady: 'Você pode fechar agora.',
      closeAria: 'Fechar anúncio',
      unmute: 'Ativar som',
      ctaDefault: 'Abrir',
      stageClickAria: 'Abrir destino do anúncio',
    },
    en: {
      missingMedia: 'Set mediaType and mediaSrc in the URL.',
      missingTarget: 'Set targetUrl in the URL (click destination).',
      invalidType: 'Invalid mediaType.',
      invalidTargetOpen: 'targetOpen must be same or external.',
      htmlCors:
        'Could not load HTML: use a same-origin file (same site folder).',
      htmlFail: 'Failed to load ad HTML.',
      iframeBlocked:
        'This page cannot be embedded (X-Frame-Options or CSP). Use local image or video.',
      closeReady: 'You may close now.',
      closeAria: 'Close ad',
      unmute: 'Unmute',
      ctaDefault: 'Open',
      stageClickAria: 'Open ad destination',
    },
  };

  function parseBool(value, defaultValue) {
    if (value === null || value === '') return defaultValue;
    var v = String(value).toLowerCase();
    if (v === 'true' || v === '1' || v === 'yes') return true;
    if (v === 'false' || v === '0' || v === 'no') return false;
    return defaultValue;
  }

  function profileDefaults(adProfile) {
    var p = {
      closeAfter: 30,
      showCountdown: true,
      countdownLabel: 'Fechar em {s} s',
      closeStyle: 'both',
      closeLabel: 'Fechar',
      mediaType: '',
      mediaSrc: '',
      targetUrl: '',
      targetOpen: 'same',
      ctaLabel: '',
      clickMedia: true,
      videoAutoplay: true,
      videoMuted: true,
      videoControls: false,
      videoLoop: false,
      overlayColor: '#000000',
      locale: 'pt',
    };
    if (adProfile === 'narrated-video') {
      p.mediaType = 'video';
      p.videoAutoplay = true;
      p.videoMuted = false;
      p.videoControls = false;
      p.videoLoop = false;
      p.clickMedia = true;
      p.targetOpen = 'external';
      p.closeAfter = 15;
      p.ctaLabel = 'Baixar no Google Play';
    } else if (adProfile === 'silent-video') {
      p.mediaType = 'video';
      p.videoAutoplay = true;
      p.videoMuted = true;
      p.videoControls = false;
      p.videoLoop = true;
    } else if (adProfile === 'animated-banner') {
      p.mediaType = 'image';
      p.clickMedia = true;
      p.closeAfter = 15;
    } else if (adProfile === 'static-banner') {
      p.mediaType = 'image';
      p.clickMedia = true;
    }
    return p;
  }

  function parseConfig() {
    var params = new URLSearchParams(window.location.search);
    var adProfile = (params.get('adProfile') || '').toLowerCase();
    var d = profileDefaults(adProfile);

    var closeAfterRaw = params.has('closeAfter')
      ? params.get('closeAfter')
      : String(d.closeAfter);
    var closeAfter = parseInt(closeAfterRaw, 10);
    if (Number.isNaN(closeAfter)) closeAfter = d.closeAfter;
    closeAfter = Math.max(0, Math.min(120, closeAfter));

    var locale = params.has('locale')
      ? params.get('locale') === 'en'
        ? 'en'
        : 'pt'
      : d.locale;
    var closeStyle = (
      params.has('closeStyle') ? params.get('closeStyle') : d.closeStyle
    ).toLowerCase();
    if (['x', 'label', 'both'].indexOf(closeStyle) === -1) closeStyle = 'both';

    var targetOpen = (
      params.has('targetOpen') ? params.get('targetOpen') : d.targetOpen
    ).toLowerCase();
    if (['same', 'external'].indexOf(targetOpen) === -1) targetOpen = 'same';

    return {
      version: ADS_MODULE_VERSION,
      adProfile: adProfile || '',
      closeAfter: closeAfter,
      showCountdown: params.has('showCountdown')
        ? parseBool(params.get('showCountdown'), true)
        : d.showCountdown,
      countdownLabel: params.has('countdownLabel')
        ? params.get('countdownLabel')
        : d.countdownLabel,
      closeStyle: closeStyle,
      closeLabel: params.has('closeLabel')
        ? params.get('closeLabel')
        : d.closeLabel,
      mediaType: (
        params.has('mediaType') ? params.get('mediaType') : d.mediaType
      ).toLowerCase(),
      mediaSrc: params.has('mediaSrc') ? params.get('mediaSrc') : d.mediaSrc,
      targetUrl: params.has('targetUrl') ? params.get('targetUrl') : d.targetUrl,
      targetOpen: targetOpen,
      ctaLabel: params.has('ctaLabel') ? params.get('ctaLabel') : d.ctaLabel,
      clickMedia: params.has('clickMedia')
        ? parseBool(params.get('clickMedia'), true)
        : d.clickMedia,
      videoAutoplay: params.has('videoAutoplay')
        ? parseBool(params.get('videoAutoplay'), true)
        : d.videoAutoplay,
      videoMuted: params.has('videoMuted')
        ? parseBool(params.get('videoMuted'), true)
        : d.videoMuted,
      videoControls: params.has('videoControls')
        ? parseBool(params.get('videoControls'), false)
        : d.videoControls,
      videoLoop: params.has('videoLoop')
        ? parseBool(params.get('videoLoop'), false)
        : d.videoLoop,
      overlayColor: params.has('overlayColor')
        ? params.get('overlayColor')
        : d.overlayColor,
      locale: locale,
    };
  }

  function t(cfg, key) {
    var pack = STRINGS[cfg.locale] || STRINGS.pt;
    return pack[key] || STRINGS.pt[key] || key;
  }

  function showError(el, msg) {
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
  }

  function resolveMediaUrl(src) {
    if (!src) return '';
    try {
      return new URL(src, window.location.href).href;
    } catch (e) {
      return src;
    }
  }

  function resolveTargetUrl(cfg) {
    if (!cfg.targetUrl) return '';
    try {
      return new URL(cfg.targetUrl, window.location.href).href;
    } catch (e) {
      return cfg.targetUrl;
    }
  }

  function postToParent(payload) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(payload, '*');
        return true;
      }
    } catch (e) {
      /* ignore */
    }
    return false;
  }

  function redirectWhenCountdownEnds(cfg) {
    var url = resolveTargetUrl(cfg);
    if (!url) return;

    var sent = postToParent({
      type: 'ads-module:complete',
      version: cfg.version,
      url: url,
    });
    if (sent) return;

    try {
      if (window.top && window.top !== window) {
        window.top.location.href = url;
      } else {
        window.location.href = url;
      }
    } catch (e) {
      /* parent must handle ads-module:complete */
    }
  }

  function navigateTarget(cfg) {
    var url = resolveTargetUrl(cfg);
    if (!url) return;

    var sent = postToParent({
      type: 'ads-module:click',
      version: cfg.version,
      url: url,
      targetOpen: cfg.targetOpen,
    });

    if (sent) return;

    if (cfg.targetOpen === 'external') {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    try {
      if (window.top && window.top !== window) {
        window.top.location.href = url;
      } else {
        window.location.href = url;
      }
    } catch (e) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  function wireCta(cfg, stage, errorEl) {
    var ctaBtn = document.getElementById('ads-cta-btn');
    if (ctaBtn) {
      ctaBtn.textContent = cfg.ctaLabel || t(cfg, 'ctaDefault');
      ctaBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        navigateTarget(cfg);
      });
    }

    if (!cfg.targetUrl) {
      showError(errorEl, t(cfg, 'missingTarget'));
      if (ctaBtn) ctaBtn.disabled = true;
      return;
    }

    if (cfg.clickMedia && stage) {
      stage.classList.add('ads-stage--clickable');
      stage.setAttribute('role', 'button');
      stage.setAttribute('tabindex', '0');
      stage.setAttribute('aria-label', t(cfg, 'stageClickAria'));
      stage.addEventListener('click', function () {
        navigateTarget(cfg);
      });
      stage.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          navigateTarget(cfg);
        }
      });
    }
  }

  function renderMedia(cfg, stage, errorEl) {
    if (!cfg.mediaType || !cfg.mediaSrc) {
      showError(errorEl, t(cfg, 'missingMedia'));
      return;
    }

    var url = resolveMediaUrl(cfg.mediaSrc);

    if (cfg.mediaType === 'image') {
      var img = document.createElement('img');
      img.src = url;
      img.alt = '';
      img.decoding = 'async';
      stage.appendChild(img);
      return;
    }

    if (cfg.mediaType === 'video') {
      var video = document.createElement('video');
      video.src = url;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.controls = cfg.videoControls;
      video.loop = cfg.videoLoop;
      if (cfg.videoAutoplay) {
        video.autoplay = true;
      }
      video.muted = cfg.videoMuted;
      video.defaultMuted = cfg.videoMuted;
      stage.appendChild(video);

      var unmuteBtn = document.getElementById('ads-unmute');
      if (unmuteBtn && cfg.videoAutoplay && cfg.videoMuted) {
        unmuteBtn.textContent = t(cfg, 'unmute');
        video.addEventListener('play', function () {
          if (video.muted) unmuteBtn.hidden = false;
        });
        unmuteBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          video.muted = false;
          unmuteBtn.hidden = true;
        });
      }

      if (unmuteBtn) unmuteBtn.hidden = true;

      if (cfg.videoAutoplay) {
        var tryPlay = video.play();
        if (tryPlay && typeof tryPlay.catch === 'function') {
          tryPlay.catch(function () {
            if (unmuteBtn) unmuteBtn.hidden = true;
            if (!cfg.videoMuted) {
              video.muted = true;
              var mutedPlay = video.play();
              if (mutedPlay && typeof mutedPlay.then === 'function') {
                mutedPlay.then(function () {
                  video.muted = false;
                  var withSound = video.play();
                  if (withSound && typeof withSound.catch === 'function') {
                    withSound.catch(function () {
                      video.muted = true;
                      video.play();
                    });
                  }
                });
              }
            }
          });
        }
      }
      return;
    }

    if (cfg.mediaType === 'html') {
      fetch(url, { credentials: 'same-origin' })
        .then(function (res) {
          if (!res.ok) throw new Error('http');
          return res.text();
        })
        .then(function (html) {
          var wrap = document.createElement('div');
          wrap.className = 'ads-html-wrap';
          wrap.innerHTML = html;
          stage.appendChild(wrap);
        })
        .catch(function () {
          showError(errorEl, t(cfg, 'htmlCors'));
        });
      return;
    }

    if (cfg.mediaType === 'iframe') {
      var frame = document.createElement('iframe');
      frame.className = 'ads-inner-frame';
      frame.src = url;
      frame.title = 'Anúncio';
      frame.setAttribute(
        'sandbox',
        'allow-scripts allow-same-origin allow-popups allow-forms allow-presentation'
      );
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      frame.addEventListener('error', function () {
        showError(errorEl, t(cfg, 'iframeBlocked'));
      });
      stage.appendChild(frame);
      return;
    }

    showError(errorEl, t(cfg, 'invalidType'));
  }

  function postClosed(cfg) {
    postToParent({
      type: 'ads-module:closed',
      version: cfg.version,
    });
  }

  function startCountdown(cfg, elements) {
    var remaining = cfg.closeAfter;
    var wrap = elements.closeWrap;
    var btn = elements.closeBtn;
    var countdownEl = elements.countdownEl;
    var unlocked = remaining <= 0;

    function fmtLabel(sec) {
      return cfg.countdownLabel.replace(/\{s\}/g, String(sec));
    }

    function unlockClose() {
      unlocked = true;
      wrap.classList.remove('ads-close-wrap--locked');
      wrap.classList.add('ads-close-wrap--ready', 'ads-close-wrap--pulse');
      btn.disabled = false;
      btn.setAttribute('aria-disabled', 'false');
      btn.setAttribute('aria-label', t(cfg, 'closeAria'));
      if (cfg.showCountdown) {
        countdownEl.textContent = t(cfg, 'closeReady');
      }
      redirectWhenCountdownEnds(cfg);
    }

    function tick() {
      if (unlocked) return;
      if (remaining > 0) {
        if (cfg.showCountdown) {
          countdownEl.textContent = fmtLabel(remaining);
        } else {
          countdownEl.textContent = '';
        }
        remaining -= 1;
        window.setTimeout(tick, 1000);
      } else {
        unlockClose();
      }
    }

    if (unlocked) {
      unlockClose();
    } else {
      tick();
    }
  }

  function onClose(cfg) {
    postClosed(cfg);
    document.body.innerHTML = '';
    document.body.style.background = 'transparent';
  }

  function applyChrome(cfg, root, closeWrap) {
    root.style.setProperty('--ads-overlay', cfg.overlayColor);
    document.documentElement.lang = cfg.locale === 'en' ? 'en' : 'pt-BR';

    var labelEl = document.getElementById('ads-close-label');
    if (labelEl) labelEl.textContent = cfg.closeLabel;

    closeWrap.classList.add('ads-close-style-' + cfg.closeStyle);

    if (!cfg.showCountdown && cfg.closeAfter > 0) {
      var countdownEl = document.getElementById('ads-chrome-label');
      if (countdownEl) countdownEl.textContent = '…';
    }
  }

  function init() {
    var cfg = parseConfig();
    var root = document.getElementById('ads-root');
    var stage = document.getElementById('ads-stage');
    var errorEl = document.getElementById('ads-error');
    var closeWrap = document.getElementById('ads-close-wrap');
    var closeBtn = document.getElementById('ads-close-btn');
    var countdownEl = document.getElementById('ads-chrome-label');

    if (!root || !stage || !closeBtn || !closeWrap) return;

    if (['same', 'external'].indexOf(cfg.targetOpen) === -1) {
      showError(errorEl, t(cfg, 'invalidTargetOpen'));
    }

    root.hidden = false;
    applyChrome(cfg, root, closeWrap);
    renderMedia(cfg, stage, errorEl);
    wireCta(cfg, stage, errorEl);

    closeBtn.addEventListener('click', function () {
      if (closeBtn.disabled) return;
      onClose(cfg);
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      if (closeBtn.disabled) {
        ev.preventDefault();
        return;
      }
      onClose(cfg);
    });

    startCountdown(cfg, {
      closeWrap: closeWrap,
      closeBtn: closeBtn,
      countdownEl: countdownEl,
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.ADS_MODULE_VERSION = ADS_MODULE_VERSION;
})();