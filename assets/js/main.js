/* Portfólio · Wagner Gomes
   Para trocar os contatos, edite só o objeto CONTATO abaixo.
   Link vazio = o botão some. */
const CONTATO = {
  email: 'wagnergomes7@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/wagnergomessilva/',
  whatsapp: '5584994293473',
  github: ''
};

(function () {
  'use strict';

  var EN = (document.documentElement.lang || '').indexOf('en') === 0;

  // ---------- Troca de idioma: leva junto a seção atual ----------
  document.querySelectorAll('.menu__idioma').forEach(function (a) {
    a.addEventListener('click', function () { if (location.hash) a.href = a.getAttribute('href').split('#')[0] + location.hash; });
  });

  // ---------- Contatos ----------
  document.querySelectorAll('[data-contato]').forEach(function (a) {
    var tipo = a.getAttribute('data-contato');
    var valor = CONTATO[tipo];
    if (!valor) { a.remove(); return; }
    if (tipo === 'email') a.href = 'mailto:' + valor;
    else if (tipo === 'whatsapp') a.href = 'https://wa.me/' + valor + '?text=' + encodeURIComponent(EN ? "Hi Wagner! I saw your portfolio and I'd like to talk." : 'Olá, Wagner! Vi seu portfólio e gostaria de conversar.');
    else a.href = valor;
  });

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // ---------- Topo: borda ao rolar ----------
  var topo = document.getElementById('topo');
  var aoRolar = function () { topo.classList.toggle('rolou', window.scrollY > 8); };
  aoRolar();
  window.addEventListener('scroll', aoRolar, { passive: true });

  // ---------- Menu móvel ----------
  var botao = document.querySelector('.menu__botao');
  var lista = document.getElementById('menu-lista');
  if (botao && lista) {
    var fechar = function () { lista.classList.remove('aberto'); botao.setAttribute('aria-expanded', 'false'); };
    botao.addEventListener('click', function () {
      var aberto = lista.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    lista.addEventListener('click', function (e) { if (e.target.closest('a')) fechar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });
  }

  // ---------- Link ativo no menu ----------
  var links = Array.prototype.slice.call(document.querySelectorAll('.menu__lista a[href^="#"]'));
  var secoes = links.map(function (l) { return document.querySelector(l.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && secoes.length) {
    var obsMenu = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('ativo', l.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach(function (s) { obsMenu.observe(s); });
  }

  // ---------- Entrada suave (o conteúdo continua visível se algo falhar) ----------
  var semMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!semMovimento && 'IntersectionObserver' in window) {
    var alvos = document.querySelectorAll('.secao__cabeca, .kpi, .caso, .mini, .diagrama, .decisao, .pilar, .linha__item, .painel, .stack__grupo, .contato__inner');
    alvos.forEach(function (el) { el.classList.add('revela'); });
    document.documentElement.classList.add('anima');
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    alvos.forEach(function (el) { obs.observe(el); });
    // Garantia: nada fica escondido depois de 2,5 s
    setTimeout(function () { alvos.forEach(function (el) { el.classList.add('visivel'); }); }, 2500);
  }

  // ---------- Contagem dos números (o valor final já está no HTML) ----------
  var contadores = document.querySelectorAll('[data-contar]');
  if (!semMovimento && 'IntersectionObserver' in window && contadores.length) {
    var formatar = function (n, dec) {
      return n.toLocaleString(EN ? 'en-US' : 'pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    };
    var animar = function (el) {
      var alvo = parseFloat(el.getAttribute('data-contar'));
      var dec = parseInt(el.getAttribute('data-decimais') || '0', 10);
      var pre = el.getAttribute('data-prefixo') || '';
      var suf = el.getAttribute('data-sufixo') || '';
      var final = el.textContent;
      var inicio = null, duracao = 1400;
      var passo = function (t) {
        if (!inicio) inicio = t;
        var p = Math.min((t - inicio) / duracao, 1);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + formatar(alvo * e, dec) + suf;
        if (p < 1) requestAnimationFrame(passo); else el.textContent = final;
      };
      requestAnimationFrame(passo);
    };
    var obsN = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { animar(en.target); obsN.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    contadores.forEach(function (el) { obsN.observe(el); });
  }
})();
