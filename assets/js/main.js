/* ==========================================================================
   MOVE CAR – comportamento do site
   --------------------------------------------------------------------------
   · Renderiza serviços, galeria, diferenciais e rodapé a partir de config.js
   · Animações de entrada, contadores e paralaxe leve (desligados quando o
     sistema pede redução de movimento)
   · Galeria com filtros, comparativo antes/depois e visualização ampliada
   · Formulário de agendamento: valida, monta a mensagem e abre o WhatsApp
   Nenhuma credencial é usada aqui. Este arquivo é público.
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  html.classList.remove('no-js');
  html.classList.add('js');

  var C = window.MOVE_CAR;
  if (!C) {
    console.error('MOVE CAR: assets/js/config.js não foi carregado.');
    return;
  }

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA_BASE = 'https://wa.me/' + C.whatsapp.numero;
  var MAPA_Q = encodeURIComponent(C.mapa.consulta);
  var END = C.empresa.endereco;
  var ENDERECO_TXT = END.logradouro + ' – ' + END.bairro + ', ' + END.cidade + ' – ' + END.estado + ', ' + END.pais;

  var ICONES = {
    detalhe: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/><path d="M8.5 11h5M11 8.5v5"/>',
    cuidado: '<path d="M12 3.5 19 6v5.5c0 4.4-2.9 7.6-7 9-4.1-1.4-7-4.6-7-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    servicos: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    qualidade: '<path d="m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 17l-5.3 2.6 1-5.8-4.2-4.1 5.9-.9z"/>',
    personalizado: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20.5c1.2-3.6 4-5.5 7.2-5.5s6 1.9 7.2 5.5"/>'
  };

  /* ---------- utilidades ---------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function waLink(msg) {
    return WA_BASE + '?text=' + encodeURIComponent(msg || C.whatsapp.mensagemPadrao);
  }

  function hojeISO() {
    var d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }

  function dataBR(iso) {
    var p = iso.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }

  // remove caracteres de controle digitados pelo visitante
  function limpar(v) {
    return String(v || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
  }

  function nomeCategoria(id) {
    var c = C.categorias.filter(function (x) { return x.id === id; })[0];
    return c ? c.nome : '';
  }

  // Quadro de mídia: a legenda fica por trás; a imagem real cobre quando existir.
  // Se o arquivo não carregar, o listener global remove a imagem e a legenda permanece.
  function mediaHtml(src, alt, legenda, classe) {
    return '<div class="media ' + (classe || '') + '">' +
      '<span class="media__placeholder">' + esc(legenda) + '</span>' +
      (src ? '<img data-media src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">' : '') +
      '</div>';
  }

  /* ---------- renderização ---------- */

  function preencherDadosDaEmpresa() {
    $$('[data-bind="whatsapp"]').forEach(function (el) { el.textContent = C.whatsapp.exibicao; });
    $$('[data-bind="endereco"]').forEach(function (el) { el.textContent = ENDERECO_TXT; });
    $$('[data-wa]').forEach(function (a) { a.href = waLink(a.getAttribute('data-wa-msg')); });
    $('#ano').textContent = new Date().getFullYear();
  }

  function renderNumeros() {
    $('#num-fundacao').setAttribute('data-count', C.empresa.fundacao);
    $('#num-atendimentos').setAttribute('data-count', C.empresa.atendimentos);
    $('#num-sufixo').textContent = C.empresa.sufixoAtendimentos || '';
  }

  function renderServicos() {
    $('#servicos-grid').innerHTML = C.servicos.map(function (s, i) {
      return '<div class="servico reveal" style="--d:' + (i * 110) + 'ms">' +
        '<article class="card">' +
          mediaHtml(s.foto, s.alt, 'Foto em breve', 'card__media') +
          '<div class="card__body">' +
            '<span class="card__num">0' + (i + 1) + '</span>' +
            '<h3 class="card__title">' + esc(s.nome) + '</h3>' +
            '<p class="card__text">' + esc(s.resumo) + '</p>' +
            '<div class="card__detail" id="detalhe-' + esc(s.id) + '"><div><p>' + esc(s.detalhe) + '</p></div></div>' +
            '<div class="card__actions">' +
              '<button class="btn btn--ghost btn--sm" type="button" aria-expanded="false" aria-controls="detalhe-' + esc(s.id) + '" data-toggle>Saiba mais</button>' +
              '<button class="btn btn--solid btn--sm" type="button" data-agendar="' + esc(s.id) + '">Agendar</button>' +
            '</div>' +
          '</div>' +
        '</article>' +
      '</div>';
    }).join('');
  }

  function renderGaleria() {
    var todos = [{ id: 'todos', nome: 'Todos' }].concat(C.categorias);
    $('#filtros').innerHTML = todos.map(function (c, i) {
      return '<button class="filtro" type="button" data-filtro="' + esc(c.id) + '" aria-pressed="' + (i === 0) + '">' + esc(c.nome) + '</button>';
    }).join('');

    $('#galeria-grid').innerHTML = C.galeria.map(function (item, i) {
      var delay = 'animation-delay:' + (i * 80) + 'ms';
      var cat = nomeCategoria(item.categoria);

      if (item.tipo === 'comparativo') {
        return '<li class="galeria__item galeria__item--wide" data-cat="' + esc(item.categoria) + '" style="' + delay + '">' +
          '<div class="comparativo" style="--pos:50%">' +
            '<div class="media comparativo__depois">' +
              '<span class="media__placeholder">Depois · foto em breve</span>' +
              (item.depois ? '<img data-media src="' + esc(item.depois) + '" alt="' + esc(item.alt) + ' – depois" loading="lazy" decoding="async">' : '') +
            '</div>' +
            '<div class="media comparativo__antes">' +
              '<span class="media__placeholder">Antes · foto em breve</span>' +
              (item.antes ? '<img data-media src="' + esc(item.antes) + '" alt="' + esc(item.alt) + ' – antes" loading="lazy" decoding="async">' : '') +
            '</div>' +
            '<span class="tag tag--antes">Antes</span>' +
            '<span class="tag tag--depois">Depois</span>' +
            '<input class="comparativo__range" type="range" min="0" max="100" value="50" aria-label="Arraste para comparar antes e depois">' +
          '</div>' +
          '<div class="galeria__caption">' +
            '<span><span class="cat">' + esc(cat) + '</span></span>' +
            '<button class="btn btn--ghost btn--sm" type="button" data-ampliar="' + i + '">Ampliar depois</button>' +
          '</div>' +
        '</li>';
      }

      return '<li class="galeria__item" data-cat="' + esc(item.categoria) + '" style="' + delay + '">' +
        '<button class="galeria__btn" type="button" data-ampliar="' + i + '" aria-label="Ampliar: ' + esc(item.titulo) + '">' +
          mediaHtml(item.src, item.alt, 'Foto em breve') +
        '</button>' +
        '<div class="galeria__caption">' +
          '<span class="cat">' + esc(cat) + '</span>' +
          '<span>' + esc(item.titulo) + '</span>' +
        '</div>' +
      '</li>';
    }).join('');
  }

  function renderMotivos() {
    $('#motivos').innerHTML = C.motivos.map(function (m, i) {
      return '<li class="motivo reveal" style="--d:' + (i * 90) + 'ms">' +
        '<svg class="motivo__icone" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONES[m.icone] || '') + '</svg>' +
        '<h3>' + esc(m.titulo) + '</h3>' +
        '<p>' + esc(m.texto) + '</p>' +
      '</li>';
    }).join('');
  }

  function renderRodape() {
    $('#rodape-servicos').innerHTML = C.servicos.map(function (s) {
      return '<li><a href="#servicos">' + esc(s.nome) + '</a></li>';
    }).join('');

    $('#rodape-horarios').innerHTML = C.horarios.map(function (h) {
      return '<li>' + esc(h.dias) + ': ' + esc(h.horario) + '</li>';
    }).join('');

    if (C.empresa.instagram) {
      $('#rodape-instagram').href = C.empresa.instagram;
      $('#rodape-instagram-item').hidden = false;
    }
  }

  // dados estruturados para buscadores, gerados a partir do mesmo config.js
  function renderSchema() {
    var dados = {
      '@context': 'https://schema.org',
      '@type': 'AutomotiveBusiness',
      name: C.empresa.nomeCompleto,
      description: C.seo.descricao,
      telephone: C.whatsapp.exibicao,
      foundingDate: String(C.empresa.fundacao),
      address: {
        '@type': 'PostalAddress',
        streetAddress: END.logradouro,
        addressLocality: END.cidade,
        addressRegion: END.estado,
        addressCountry: 'BR'
      }
    };
    if (C.empresa.instagram) dados.sameAs = [C.empresa.instagram];

    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(dados);
    document.head.appendChild(s);
  }

  function configurarMapa() {
    $('#mapa-iframe').src = 'https://www.google.com/maps?q=' + MAPA_Q + '&output=embed';
    $('#btn-como-chegar').href = 'https://www.google.com/maps/dir/?api=1&destination=' + MAPA_Q;
    $('#btn-abrir-mapa').href = 'https://www.google.com/maps/search/?api=1&query=' + MAPA_Q;
  }

  /* ---------- cabeçalho e menu ---------- */

  function configurarCabecalho() {
    var header = $('.site-header');
    var toggle = $('.nav-toggle');
    var menu = $('#menu');
    var links = $$('.site-nav a[href^="#"]');

    function aoRolar() {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    }
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });

    function definirMenu(aberto) {
      header.classList.toggle('is-open', aberto);
      toggle.setAttribute('aria-expanded', String(aberto));
      toggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
      html.classList.toggle('menu-open', aberto);
    }

    toggle.addEventListener('click', function () {
      definirMenu(!header.classList.contains('is-open'));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) definirMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') definirMenu(false);
    });

    // indica no menu a seção que está visível
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) {
            if (l.getAttribute('href') === '#' + en.target.id) l.setAttribute('aria-current', 'true');
            else l.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });

      links.forEach(function (l) {
        var alvo = document.getElementById(l.getAttribute('href').slice(1));
        if (alvo) io.observe(alvo);
      });
    }
  }

  /* ---------- serviços ---------- */

  function configurarServicos() {
    $('#servicos-grid').addEventListener('click', function (e) {
      var botao = e.target.closest('[data-toggle]');
      if (botao) {
        var det = botao.closest('.card').querySelector('.card__detail');
        var aberto = det.classList.toggle('is-open');
        botao.setAttribute('aria-expanded', String(aberto));
        botao.textContent = aberto ? 'Fechar' : 'Saiba mais';
        return;
      }

      var agendar = e.target.closest('[data-agendar]');
      if (agendar) {
        var id = agendar.getAttribute('data-agendar');
        var servico = C.servicos.filter(function (x) { return x.id === id; })[0];
        if (servico) $('#f-servico').value = servico.nome;
        $('#agendamento').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        setTimeout(function () {
          $('#f-nome').focus({ preventScroll: true });
        }, reduceMotion ? 0 : 700);
      }
    });
  }

  /* ---------- galeria ---------- */

  function configurarGaleria() {
    // filtros por categoria
    var filtros = $$('.filtro');
    filtros.forEach(function (botao) {
      botao.addEventListener('click', function () {
        var f = botao.getAttribute('data-filtro');
        filtros.forEach(function (b) { b.setAttribute('aria-pressed', String(b === botao)); });
        $$('.galeria__item').forEach(function (li) {
          li.hidden = !(f === 'todos' || li.getAttribute('data-cat') === f);
        });
      });
    });

    // controle deslizante do comparativo antes/depois
    $$('.comparativo__range').forEach(function (r) {
      r.addEventListener('input', function () {
        r.closest('.comparativo').style.setProperty('--pos', r.value + '%');
      });
    });

    // visualização ampliada
    var dlg = $('#lightbox');
    var img = $('#lightbox-img');
    var cap = $('#lightbox-cap');
    var itens = C.galeria.map(function (it) {
      var comp = it.tipo === 'comparativo';
      return {
        src: comp ? it.depois : it.src,
        alt: it.alt,
        legenda: comp ? 'Depois · ' + it.titulo : it.titulo
      };
    });
    var atual = 0;

    function mostrar(i) {
      atual = (i + itens.length) % itens.length;
      var it = itens[atual];
      img.src = it.src;
      img.alt = it.alt;
      cap.textContent = it.legenda + '   ' + (atual + 1) + ' / ' + itens.length;
    }

    img.addEventListener('error', function () {
      cap.textContent += ' · foto ainda não disponível';
    });

    function abrir(i) {
      mostrar(i);
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    }

    $('#galeria-grid').addEventListener('click', function (e) {
      var botao = e.target.closest('[data-ampliar]');
      if (botao) abrir(Number(botao.getAttribute('data-ampliar')));
    });

    $('.lightbox__fechar').addEventListener('click', function () { dlg.close(); });
    $('.lightbox__nav--prev').addEventListener('click', function () { mostrar(atual - 1); });
    $('.lightbox__nav--next').addEventListener('click', function () { mostrar(atual + 1); });

    // fechar ao tocar no fundo escuro
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) dlg.close();
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') mostrar(atual - 1);
      if (e.key === 'ArrowRight') mostrar(atual + 1);
    });
  }

  /* ---------- formulário de agendamento ---------- */

  function setStatus(texto, tipo) {
    var el = $('#form-status');
    el.textContent = texto;
    el.className = 'form__status' + (tipo === 'ok' ? ' is-ok' : tipo === 'erro' ? ' is-erro' : '');
  }

  function montarMensagem(d) {
    return [
      'Olá, MOVE CAR! Gostaria de solicitar um agendamento.',
      '',
      'Nome: ' + d.nome,
      'Telefone: ' + d.telefone,
      'Veículo: ' + d.veiculo,
      'Serviço: ' + d.servico,
      'Data pretendida: ' + dataBR(d.data),
      'Horário: ' + d.horario,
      'Observações: ' + (d.observacoes || '—')
    ].join('\n');
  }

  function configurarFormulario() {
    var form = $('#form-agendamento');
    var select = $('#f-servico');
    var dataInput = $('#f-data');
    var fallback = $('#wa-fallback');

    select.innerHTML = '<option value="">Selecione o serviço</option>' + C.servicos.map(function (s) {
      return '<option value="' + esc(s.nome) + '">' + esc(s.nome) + '</option>';
    }).join('');
    dataInput.min = hojeISO();

    var campos = {
      nome: {
        el: $('#f-nome'),
        ok: function (v) { return v.trim().length >= 3; },
        msg: 'Informe o nome do cliente.'
      },
      telefone: {
        el: $('#f-telefone'),
        ok: function (v) { var n = v.replace(/\D/g, ''); return n.length === 10 || n.length === 11; },
        msg: 'Informe o telefone com DDD (10 ou 11 dígitos).'
      },
      veiculo: {
        el: $('#f-veiculo'),
        ok: function (v) { return v.trim().length >= 2; },
        msg: 'Informe o modelo do veículo.'
      },
      servico: {
        el: select,
        ok: function (v) { return v !== ''; },
        msg: 'Escolha o serviço desejado.'
      },
      data: {
        el: dataInput,
        ok: function (v) { return v !== '' && v >= hojeISO(); },
        msg: 'Escolha uma data a partir de hoje.'
      },
      horario: {
        el: $('#f-horario'),
        ok: function (v) { return v !== ''; },
        msg: 'Escolha o horário pretendido.'
      },
      observacoes: {
        el: $('#f-obs'),
        ok: function (v) { return v.length <= 500; },
        msg: 'Use no máximo 500 caracteres.'
      }
    };

    function validarCampo(c) {
      var ok = c.ok(c.el.value);
      c.el.closest('.field').classList.toggle('has-error', !ok);
      c.el.setAttribute('aria-invalid', String(!ok));
      document.getElementById(c.el.id + '-erro').textContent = ok ? '' : c.msg;
      return ok;
    }

    Object.keys(campos).forEach(function (k) {
      var c = campos[k];
      c.el.addEventListener('blur', function () {
        if (c.el.value !== '') validarCampo(c);
      });
      c.el.addEventListener('input', function () {
        if (c.el.closest('.field').classList.contains('has-error')) validarCampo(c);
      });
      c.el.addEventListener('change', function () {
        if (c.el.closest('.field').classList.contains('has-error')) validarCampo(c);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var primeiroInvalido = null;
      Object.keys(campos).forEach(function (k) {
        if (!validarCampo(campos[k]) && !primeiroInvalido) primeiroInvalido = campos[k].el;
      });

      if (primeiroInvalido) {
        setStatus('Revise os campos destacados para continuar.', 'erro');
        primeiroInvalido.focus();
        return;
      }

      var dados = {
        nome: limpar($('#f-nome').value),
        telefone: limpar($('#f-telefone').value),
        veiculo: limpar($('#f-veiculo').value),
        servico: select.value,
        data: dataInput.value,
        horario: $('#f-horario').value,
        observacoes: limpar($('#f-obs').value)
      };

      var url = waLink(montarMensagem(dados));

      // o link de reserva fica disponível caso o navegador bloqueie a nova aba
      fallback.href = url;
      fallback.hidden = false;
      window.open(url, '_blank', 'noopener');

      setStatus('Abrimos o WhatsApp com a sua solicitação. Envie a mensagem na conversa para que a equipe confirme o horário.', 'ok');
    });
  }

  /* ---------- animações ---------- */

  function contar(el) {
    var alvo = Number(el.getAttribute('data-count'));
    if (!isFinite(alvo)) return;
    var duracao = 1700;
    var inicio = null;
    el.textContent = '0';

    function passo(t) {
      if (inicio === null) inicio = t;
      var p = Math.min((t - inicio) / duracao, 1);
      el.textContent = String(Math.round(alvo * (1 - Math.pow(1 - p, 4))));
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  function configurarAnimacoes() {
    var podeObservar = !reduceMotion && 'IntersectionObserver' in window;

    // revelar elementos ao rolar
    var reveals = $$('.reveal');
    if (!podeObservar) {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var ioR = new IntersectionObserver(function (entradas, obs) {
        entradas.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            obs.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(function (el) { ioR.observe(el); });
    }

    // contadores animados (com reduced motion, o valor final já aparece)
    if (podeObservar) {
      var ioC = new IntersectionObserver(function (entradas, obs) {
        entradas.forEach(function (en) {
          if (en.isIntersecting) {
            contar(en.target);
            obs.unobserve(en.target);
          }
        });
      }, { threshold: 0.6 });
      $$('[data-count]').forEach(function (el) { ioC.observe(el); });
    }

    // paralaxe discreta da imagem do hero
    var heroImg = $('.hero__img');
    if (!reduceMotion && heroImg) {
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var y = window.scrollY;
          if (y < window.innerHeight * 1.2) {
            // só a variável muda; a escala vem do CSS (varia entre desktop e celular)
            heroImg.style.setProperty('--py', (y * 0.2).toFixed(1) + 'px');
          }
          ticking = false;
        });
      }, { passive: true });
    }
  }

  /* ---------- erro de imagem: mantém o quadro neutro ---------- */

  // Imagens que já estavam no HTML podem ter falhado antes deste script rodar.
  function tratarImagensDeMidia() {
    $$('img[data-media]').forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) {
        img.remove();
      } else if (!img.complete) {
        img.addEventListener('error', function () { img.remove(); });
      }
    });
  }

  // Imagens inseridas depois (galeria, cards) são tratadas aqui.
  document.addEventListener('error', function (e) {
    if (e.target && e.target.matches && e.target.matches('img[data-media]')) {
      e.target.remove();
    }
  }, true);

  /* ---------- inicialização ---------- */

  function init() {
    preencherDadosDaEmpresa();
    renderNumeros();
    renderServicos();
    renderGaleria();
    renderMotivos();
    renderRodape();
    renderSchema();
    configurarMapa();
    configurarCabecalho();
    configurarServicos();
    configurarGaleria();
    configurarFormulario();
    configurarAnimacoes();
    tratarImagensDeMidia();
  }

  init();
})();
