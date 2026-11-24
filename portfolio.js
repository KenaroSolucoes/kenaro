(function () {
  var cases = window.KENARO_CASES || [];
  document.getElementById('ano').textContent = new Date().getFullYear();

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function imagem(c) {
    if (c.imagem) {
      return '<img src="' + esc(c.imagem) + '" alt="Site ' + esc(c.cliente) + '" loading="lazy" width="1280" height="800">';
    }
    return '<div class="pf-marca" aria-hidden="true"><span>' + (c.marca || esc(c.cliente)) + '</span></div>';
  }

  function tags(c) {
    return (c.tags || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
  }

  function cardDestaque(c) {
    return '<article class="pf-feat">' +
      '<div class="pf-feat-img">' + imagem(c) + '</div>' +
      '<div class="pf-feat-txt">' +
        '<p class="tag">' + esc(c.tipo) + '</p>' +
        '<h2>' + esc(c.cliente) + '</h2>' +
        '<h3>' + esc(c.titulo) + '</h3>' +
        '<p>' + esc(c.resumo) + '</p>' +
        '<ul class="pf-tags">' + tags(c) + '</ul>' +
        '<a class="btn" href="' + esc(c.link) + '" target="_blank" rel="noopener">' + esc(c.linkTexto || 'Visitar site') + '</a>' +
      '</div></article>';
  }

  function cardGrade(c) {
    return '<article class="card pf-card">' +
      '<div class="pf-card-img">' + imagem(c) + '</div>' +
      '<p class="tag">' + esc(c.tipo) + '</p>' +
      '<h3>' + esc(c.cliente) + '</h3>' +
      '<p>' + esc(c.resumo) + '</p>' +
      '<ul class="pf-tags">' + tags(c) + '</ul>' +
      '<a class="pf-link" href="' + esc(c.link) + '" target="_blank" rel="noopener">' + esc(c.linkTexto || 'Visitar site') + ' &rarr;</a>' +
    '</article>';
  }

  var via = '';
  try { via = (new URLSearchParams(location.search).get('via') || '').trim().toLowerCase(); } catch (e) {}

  var destaque = null;
  if (via) {
    destaque = cases.filter(function (c) {
      return c.id === via || (c.alias || []).indexOf(via) !== -1;
    })[0] || null;
  }

  if (destaque) {
    document.getElementById('pf-tag').textContent = 'Você veio do site ' + destaque.cliente;
    document.getElementById('pf-titulo').innerHTML = 'Foi a <em>Kenaro</em> que fez o site da ' + esc(destaque.cliente) + '.';
    document.getElementById('pf-lead').textContent = 'Veja como foi o projeto e conheça o que mais já colocamos no ar.';
    document.title = 'Case ' + destaque.cliente + ' | Portfólio kenaro.';
    document.getElementById('pf-destaque-in').innerHTML = cardDestaque(destaque);
    document.getElementById('pf-destaque').hidden = false;
    document.getElementById('pf-outros-titulo').textContent = 'Outros projetos';
  }

  var resto = cases.filter(function (c) { return c !== destaque; });
  var grade = document.getElementById('pf-grade');
  grade.innerHTML = resto.map(cardGrade).join('');
  if (!resto.length) document.getElementById('pf-outros').hidden = true;
})();
