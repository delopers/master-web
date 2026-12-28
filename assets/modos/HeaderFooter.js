document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".pelotero-header");
  const navLinks = document.querySelectorAll(".pelotero-nav-bar a");
  const secciones = document.querySelectorAll("section[id]");

  // 1. Scroll suave al hacer clic en el menú
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // 2. Efecto en el Header y detección de sección activa
  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }

    let actual = "";
    secciones.forEach((sec) => {
      const top = sec.offsetTop - 180;
      if (window.scrollY >= top) {
        actual = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (actual && link.getAttribute("href").includes(actual)) {
        link.classList.add("active");
      }
    });
  }, { passive: true });

  // 3. Animación de aparición y contadores fluidos
  const seccionNosotros = document.querySelector("#nosotros");
  const elementosRevelar = document.querySelectorAll(".revelar");
  const contadores = document.querySelectorAll(".numero");
  let contadoresAnimados = false;

  const iniciarContadores = () => {
    const duracion = 1500; // 1.5 segundos en total

    contadores.forEach((contador) => {
      const objetivo = +contador.getAttribute("data-target");
      const inicio = performance.now();

      const animar = (tiempoActual) => {
        const progreso = Math.min((tiempoActual - inicio) / duracion, 1);
        // Efecto desaceleración al final (easeOutQuart)
        const ease = 1 - Math.pow(1 - progreso, 4);
        contador.innerText = Math.floor(ease * objetivo);

        if (progreso < 1) {
          requestAnimationFrame(animar);
        } else {
          contador.innerText = objetivo;
        }
      };

      requestAnimationFrame(animar);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          elementosRevelar.forEach((el, index) => {
            // Pequeño retraso escalonado entre elementos
            el.style.transitionDelay = `${index * 0.1}s`;
            el.classList.add("activo");
          });

          if (!contadoresAnimados) {
            iniciarContadores();
            contadoresAnimados = true;
          }
        }
      });
    },
    { threshold: 0.2 }
  );

  if (seccionNosotros) {
    observer.observe(seccionNosotros);
  }
});