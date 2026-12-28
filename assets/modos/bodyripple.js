document.addEventListener("pointerdown", (e) => {
    const ripple = document.createElement("span");
    const size = 120; // Tamaño máximo de la onda en píxeles
  
    ripple.className = "body-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - size / 2}px`;
    ripple.style.top = `${e.clientY - size / 2}px`;
  
    document.body.appendChild(ripple);
  
    // Elimina el elemento al terminar la animación para no consumir memoria
    ripple.addEventListener("animationend", () => {
      ripple.remove();
    });
  });
  