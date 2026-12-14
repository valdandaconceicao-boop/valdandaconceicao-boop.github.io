// Pequenos toques: revelação ao rolar, ano atual e copiar e-mail.
(function () {
  document.documentElement.classList.add("js");

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var targets = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) { observer.observe(el); });
    // Rede de segurança: nada fica invisível se algo falhar.
    setTimeout(function () {
      targets.forEach(function (el) { el.classList.add("visible"); });
    }, 2500);
  } else {
    targets.forEach(function (el) { el.classList.add("visible"); });
  }

  var button = document.getElementById("copy-email");
  if (button && navigator.clipboard) {
    button.addEventListener("click", function () {
      navigator.clipboard.writeText("valdandaconceicao@gmail.com").then(function () {
        var original = button.textContent;
        button.textContent = "Copiado ✓";
        setTimeout(function () { button.textContent = original; }, 2200);
      });
    });
  }
})();
