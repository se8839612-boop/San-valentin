// Contador de corazones
let contadorCorazones = localStorage.getItem('corazonesEnviados') || 0;
document.getElementById('contador-corazones').textContent = contadorCorazones;

function enviarCorazon() {
    contadorCorazones++;
    localStorage.setItem('corazonesEnviados', contadorCorazones);
    document.getElementById('contador-corazones').textContent = contadorCorazones;
    
    // Crear efecto de corazón flotante
    crearCorazonFlotante(event.clientX, event.clientY);
    
    // Mostrar mensaje
    const btn = event.target;
    const textoOriginal = btn.textContent;
    btn.textContent = '¡Enviado! 💝';
    btn.style.background = '#2ecc71';
    btn.style.color = 'white';
    
    setTimeout(() => {
        btn.textContent = textoOriginal;
        btn.style.background = 'white';
        btn.style.color = '#e74c3c';
    }, 2000);
}

function crearCorazonFlotante(x, y) {
    const corazon = document.createElement('div');
    corazon.textContent = '💗';
    corazon.style.position = 'fixed';
    corazon.style.left = x + 'px';
    corazon.style.top = y + 'px';
    corazon.style.fontSize = '2rem';
    corazon.style.pointerEvents = 'none';
    corazon.style.zIndex = '9999';
    corazon.style.animation = 'flotarCorazon 1s ease-out forwards';
    
    document.body.appendChild(corazon);
    
    setTimeout(() => corazon.remove(), 1000);
}

// Agregar animación CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes flotarCorazon {
        to {
            transform: translateY(-100px) scale(1.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Efecto de partículas en el hero
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero-principal');
    for (let i = 0; i < 20; i++) {
        const particula = document.createElement('div');
        particula.style.position = 'absolute';
        particula.style.width = '10px';
        particula.style.height = '10px';
        particula.style.background = 'rgba(255,255,255,0.3)';
        particula.style.borderRadius = '50%';
        particula.style.left = Math.random() * 100 + '%';
        particula.style.top = Math.random() * 100 + '%';
        particula.style.animation = `flotar ${5 + Math.random() * 5}s infinite`;
        hero.appendChild(particula);
    }
});