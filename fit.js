/* Shared by the Disco embeds. Disco gives each embed a fixed height, so when the
   block is narrower than planned and the content wraps taller, shrink the content
   to fit instead of showing a scrollbar. */
(function () {
  var framed = false; try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (!framed && !/[?&]fit/.test(location.search)) return;
  var de = document.documentElement;
  function fit() {
    de.style.zoom = '';
    var h = Math.max(de.scrollHeight, document.body.scrollHeight), room = window.innerHeight;
    var w = Math.max(de.scrollWidth, document.body.scrollWidth), wide = window.innerWidth;
    var links = document.querySelectorAll('a,button');
    for (var i = 0; i < links.length; i++) { w = Math.max(w, Math.ceil(links[i].getBoundingClientRect().right) + 1); }
    var z = Math.min(1, room / h, wide / w);
    if (z < 0.999) { de.style.zoom = Math.max(0.6, z).toFixed(3); }
  }
  de.style.overflow = 'hidden';
  window.addEventListener('load', fit); window.addEventListener('resize', fit);
  if (window.ResizeObserver) new ResizeObserver(function () { window.requestAnimationFrame(fit); }).observe(document.body);
  fit();
})();
