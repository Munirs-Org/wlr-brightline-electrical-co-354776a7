(function () {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  if (navigator.webdriver) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var done = new WeakSet();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      io.unobserve(el);
      el.classList.remove("wlr-rv");
      var delay = parseInt(el.style.getPropertyValue("--wlr-rv-delay"), 10) || 0;
      setTimeout(function () { el.classList.remove("wlr-rv-t"); el.style.removeProperty("--wlr-rv-delay"); }, delay + 900);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  function eligible(el) {
    if (done.has(el)) return false;
    if (el.getBoundingClientRect().top <= window.innerHeight) return false;
    var cs = getComputedStyle(el);
    return cs.transform === "none" && cs.position !== "fixed" && cs.position !== "sticky";
  }
  function hasPicked(el, picked, stop) {
    for (var p = el.parentElement; p && p !== stop; p = p.parentElement) if (picked.has(p)) return true;
    return false;
  }
  function targets(section) {
    var picked = new Set();
    var out = [];
    var groups = section.querySelectorAll("div, ul, ol");
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      var n = g.children.length;
      if (n < 2 || n > 12 || hasPicked(g, picked, section)) continue;
      var cs = getComputedStyle(g);
      if (cs.display !== "grid" && !(cs.display === "flex" && cs.flexDirection.indexOf("row") === 0)) continue;
      for (var j = 0; j < n; j++) { picked.add(g.children[j]); out.push([g.children[j], Math.min(j, 5) * 70]); }
    }
    var heads = section.querySelectorAll("h2, h3");
    for (var k = 0; k < heads.length; k++) {
      if (!hasPicked(heads[k], picked, section) && !picked.has(heads[k])) { picked.add(heads[k]); out.push([heads[k], 0]); }
    }
    if (out.length === 0 && section.firstElementChild) out.push([section.firstElementChild, 0]);
    return out;
  }
  function scan() {
    var sections = document.querySelectorAll("main section");
    for (var i = 1; i < sections.length; i++) {
      var s = sections[i];
      if (done.has(s)) continue;
      done.add(s);
      var list = targets(s);
      for (var j = 0; j < list.length; j++) {
        var el = list[j][0];
        if (!eligible(el)) { done.add(el); continue; }
        done.add(el);
        if (list[j][1]) el.style.setProperty("--wlr-rv-delay", list[j][1] + "ms");
        el.classList.add("wlr-rv-t", "wlr-rv");
        io.observe(el);
      }
    }
  }
  var queued = false;
  function queue() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; scan(); }); }
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll(".wlr-rv").forEach(function (el) { el.classList.remove("wlr-rv"); });
  });
  new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
  scan();
})();
