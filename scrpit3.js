// Plantillas de poemas
const plantillasPoemas = {
    romantico: [
        "En tus ojos encuentro la paz,\nmi refugio en días grises,\ncontigo el tiempo no pasa,\nsolo se detiene y sonríe.",
        "Eres la melodía que mi corazón canta,\nla luz que ilumina mis mañanas,\ncontigo todo tiene sentido,\nmi amor por ti no tiene mañanas."
    ],
    apasionado: [
        "Fuego en mi pecho arde por ti,\nllamas que nunca se apagarán,\nmi alma te busca eternamente,\npues sin ti no puedo respirar.",
        "Tus besos son mi adicción,\ntu piel mi mayor tentación,\nen tus brazos quiero perderme,\ny en tu amor eternamente vivirme."
    ],
    dulce: [
        "Como miel eres tú,\ndulzura pura y natural,\ncontigo la vida es un cuento,\nhappy ending total.",
        "Eres el azúcar en mi café,\nla cereza del pastel,\ncontigo todo es más dulce,\nmi amor por ti es natural."
    ],
    eterno: [
        "Más allá del tiempo y el espacio,\nmás allá de la vida y la muerte,\nmi amor por ti trasciende todo,\npor siempre serás mi suerte.",
        "En esta vida y en las que vengan,\nmi alma te buscará,\npues eres mi destino escrito,\nmi amor verdadero será."
    ]
};

function generarPoema() {
    const nombre = document.getElementById('nombre-amor').value;
    const tipo = document.getElementById('tipo-poema').value;
    const resultado = document.getElementById('poema-generado');
    
    if (!nombre) {
        alert('Por favor, ingresa un nombre para personalizar el poema 💕');
        return;
    }
    
    const plantillas = plantillasPoemas[tipo];
    const poemaBase = plantillas[Math.floor(Math.random() * plantillas.length)];
    const poemaPersonalizado = poemaBase.replace(/ti/g, nombre).replace(/tu/g, `de ${nombre}`);
    
    const titulos = {
        romantico: 'Para mi amor',
        apasionado: 'Pasión Eterna',
        dulce: 'Dulce Amor',
        eterno: 'Amor Infinito'
    };
    
    resultado.innerHTML = `
        <h3>${titulos[tipo]} - ${nombre}</h3>
        <p style="white-space: pre-line; font-family: 'Dancing Script', cursive; font-size: 1.5rem;">${poemaPersonalizado}</p>
        <button onclick="copiarPoemaGenerado()" class="btn-copiar" style="margin-top: 1rem;">📋 Copiar Poema</button>
    `;
    
    resultado.classList.add('visible');
    resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function copiarPoema(boton) {
    const poema = boton.parentElement.querySelector('.poema-contenido').innerText;
    navigator.clipboard.writeText(poema).then(() => {
        boton.textContent = '✅ Copiado';
        boton.classList.add('copiado');
        setTimeout(() => {
            boton.textContent = '📋 Copiar';
            boton.classList.remove('copiado');
        }, 2000);
    });
}

function copiarPoemaGenerado() {
    const poema = document.querySelector('.poema-resultado p').innerText;
    navigator.clipboard.writeText(poema).then(() => {
        const btn = event.target;
        btn.textContent = '✅ Copiado';
        setTimeout(() => {
            btn.textContent = '📋 Copiar Poema';
        }, 2000);
    });
}

// Animación de entrada para las tarjetas
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    });
    
    document.querySelectorAll('.poema-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});