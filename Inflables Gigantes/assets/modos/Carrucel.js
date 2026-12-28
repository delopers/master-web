const TOTAL = 12;
let current = 0;
let autoPlayTimer;

const getSrc = (index) => `./assets/camara/Inflables/images%20(${index + 1}).jpg`;

const container = document.querySelector('.carousel-container');
const slide = document.getElementById('slide');
const counter = document.getElementById('counter');
const title = document.getElementById('title');
const dots = document.getElementById('dots');
const thumbs = document.getElementById('thumbs');
const progress = document.getElementById('progress');

function build() {
    dots.innerHTML = '';
    thumbs.innerHTML = '';

    for (let i = 0; i < TOTAL; i++) {
        const d = document.createElement('div');
        d.className = 'dot' + (i === 0 ? ' active' : '');
        d.onclick = () => { goTo(i); resetTimer(); };
        dots.appendChild(d);

        const t = document.createElement('div');
        t.className = 'thumb' + (i === 0 ? ' active' : '');
        t.innerHTML = `<img src="${getSrc(i)}" alt="Miniatura ${i + 1}" loading="lazy">`;
        t.onclick = () => { goTo(i); resetTimer(); };
        thumbs.appendChild(t);
    }
}

function update(animate = true) {
    const src = getSrc(current);

    if (animate) {
        slide.classList.add('changing');
        setTimeout(() => {
            slide.src = src;
            slide.onload = () => slide.classList.remove('changing');
        }, 180);
    } else {
        slide.src = src;
    }

    slide.alt = `Imagen ${current + 1}`;
    if (counter) counter.textContent = `${current + 1} / ${TOTAL}`;
    if (title) title.textContent = `Imagen ${current + 1} de ${TOTAL}`;

    if (progress) {
        progress.style.width = `${((current + 1) / TOTAL) * 100}%`;
    }

    dots.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));

    const allThumbs = thumbs.querySelectorAll('.thumb');
    allThumbs.forEach((t, i) => {
        const isActive = i === current;
        t.classList.toggle('active', isActive);
        if (isActive) {
            // Mueve SOLO el scroll horizontal de las miniaturas sin afectar la página
            const scrollPos = t.offsetLeft - (thumbs.clientWidth / 2) + (t.clientWidth / 2);
            thumbs.scrollTo({
                left: scrollPos,
                behavior: 'smooth'
            });
        }
    });

}

function goTo(i) {
    current = (i + TOTAL) % TOTAL;
    update(true);
}

function startTimer() {
    autoPlayTimer = setInterval(() => goTo(current + 1), 4000);
}

function resetTimer() {
    clearInterval(autoPlayTimer);
    startTimer();
}

document.getElementById('next').onclick = () => { goTo(current + 1); resetTimer(); };
document.getElementById('prev').onclick = () => { goTo(current - 1); resetTimer(); };

// Pausa el carrusel si el usuario pasa el mouse por encima
if (container) {
    container.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
    container.addEventListener('mouseleave', startTimer);
}

// Soporte para flechas del teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { goTo(current + 1); resetTimer(); }
    if (e.key === 'ArrowLeft') { goTo(current - 1); resetTimer(); }
});

build();
update(false);
startTimer();
