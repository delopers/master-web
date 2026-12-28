document.addEventListener("DOMContentLoaded", () => {
    const contadores = document.querySelectorAll(".numero");
    const seccionNosotros = document.querySelector("#nosotros");
    let animado = false;

    const iniciarContadores = () => {
        contadores.forEach((contador) => {
            const actualizarNumero = () => {
                const objetivo = +contador.getAttribute("data-target");
                const actual = +contador.innerText;
                const incremento = objetivo / 50; // Velocidad de la animación

                if (actual < objetivo) {
                    contador.innerText = Math.ceil(actual + incremento);
                    setTimeout(actualizarNumero, 30);
                } else {
                    contador.innerText = objetivo;
                }
            };
            actualizarNumero();
        });
    };

    // Observador para activar la animación solo cuando la sección es visible en pantalla
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !animado) {
                    iniciarContadores();
                    animado = true; // Evita que se repita cada vez que suben y bajan
                }
            });
        },
        { threshold: 0.4 } // Se activa cuando se ve el 40% de la sección
    );

    if (seccionNosotros) {
        observer.observe(seccionNosotros);
    }
});