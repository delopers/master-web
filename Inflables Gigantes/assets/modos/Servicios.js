document.addEventListener('DOMContentLoaded', () => {

    // 1. FILTRO INTERACTIVO DE CATEGORÍAS
    const tabButtons = document.querySelectorAll('.tab-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Quitar clase active de todos los botones y ponerla en el clickeado
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            serviceCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // 2. GENERADOR DE MENSAJE DE WHATSAPP DINÁMICO
    const btnWhatsapp = document.getElementById('btnWhatsapp');

    btnWhatsapp.addEventListener('click', () => {
        // Reemplazar con tu número real de WhatsApp (código de país + área + número sin el +)
        const telefonoEmpresa = "+5491164496763";

        const tipo = document.getElementById('tipoEvento').value;
        const localidad = document.getElementById('localidad').value.trim();
        const fecha = document.getElementById('fechaEvento').value;

        let mensaje = `¡Hola! Me gustaría pedir presupuesto por el alquiler de inflables gigantes.\n`;
        mensaje += `• *Evento:* ${tipo}\n`;
        if (localidad) mensaje += `• *Localidad:* ${localidad}\n`;
        if (fecha) mensaje += `• *Fecha estimada:* ${fecha}\n`;
        mensaje += `\n¿Qué opciones y medidas tienen disponibles?`;

        const urlWhatsapp = `https://wa.me{telefonoEmpresa}?text=${encodeURIComponent(mensaje)}`;
        window.open(urlWhatsapp, '_blank');
    });

    // 3. ANIMACIÓN SUAVE AL HACER SCROLL (INTERSECTION OBSERVER)
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Solo anima una vez
            }
        });
    }, {
        threshold: 0.15
    });

    reveals.forEach(el => revealObserver.observe(el));
});