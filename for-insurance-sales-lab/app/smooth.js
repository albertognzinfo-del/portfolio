// Smooth, eased scrolling for in-page links (#video, #contact, ...)
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var anim = 0;
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function glide(target) {
    var start = window.scrollY, end = Math.max(0, target.getBoundingClientRect().top + start - 24);
    var dist = end - start, dur = Math.min(1100, Math.max(500, Math.abs(dist) * 0.35)), t0 = null;
    cancelAnimationFrame(anim);
    if (reduce || Math.abs(dist) < 2) { window.scrollTo(0, end); return; }
    function step(now) {
      if (t0 === null) t0 = now;
      var p = Math.min(1, (now - t0) / dur);
      window.scrollTo(0, start + dist * ease(p));
      if (p < 1) anim = requestAnimationFrame(step);
    }
    anim = requestAnimationFrame(step);
  }
  // stop the glide if the person scrolls themselves
  ['wheel', 'touchstart', 'keydown'].forEach(function (e) { window.addEventListener(e, function () { cancelAnimationFrame(anim); }, { passive: true }); });
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1), el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault(); e.stopPropagation();
    glide(el);
    try { history.replaceState(null, '', '#' + id); } catch (_) {}
  }, true);
})();
