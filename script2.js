// Filtrar galería
function filtrarGaleria(categoria) {
    // Actualizar botones
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.remove('activo');
    });
    event.target.classList.add('activo');
    
    // Filtrar items
    const items = document.querySelectorAll('.item-galeria');
    items.forEach(item => {
        if (categoria === 'todos' || item.dataset.categoria === categoria) {
            item.classList.remove('oculto');
            item.style.animation = 'aparecer 0.5s ease';
        } else {
            item.classList.add('oculto');
        }
    });
}

// Sistema de likes
function meGusta(boton) {
    const contador = boton.querySelector('.contador-likes');
    let likes = parseInt(contador.textContent);
    
    if (boton.classList.contains('liked')) {
        likes--;
        boton.classList.remove('liked');
        boton.style.background = 'rgba(255,255,255,0.2)';
    } else {
        likes++;
        boton.classList.add('liked');
        boton.style.background = '#e74c3c';
        
        // Crear corazones flotantes
        crearCorazonLikes(boton);
    }
    
    contador.textContent = likes;
}

function crearCorazonLikes(elemento) {
    const rect = elemento.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
        const corazon = document.createElement('div');
        corazon.textContent = '❤️';
        corazon.style.position = 'fixed';
        corazon.style.left = (rect.left + rect.width / 2) + 'px';
        corazon.style.top = rect.top + 'px';
        corazon.style.pointerEvents = 'none';
        corazon.style.fontSize = '1.5rem';
        corazon.style.zIndex = '9999';
        corazon.style.animation = `flotarLike 1s ease-out forwards`;
        corazon.style.animationDelay = (i * 0.1) + 's';
        
        document.body.appendChild(corazon);
        setTimeout(() => corazon.remove(), 1000);
    }
}

// Agregar animación
const style = document.createElement('style');
style.textContent = `
    @keyframes flotarLike {
        to {
            transform: translateY(-50px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Lightbox
document.querySelectorAll('.item-galeria').forEach(item => {
    item.addEventListener('click', function(e) {
        if (e.target.tagName !== 'BUTTON') {
            const emoji = this.querySelector('.emoji-grande').textContent;
            const texto = this.querySelector('.overlay p').textContent;
            
            document.getElementById('lightbox-imagen').textContent = emoji;
            document.getElementById('lightbox-texto').textContent = texto;
            document.getElementById('lightbox').classList.add('activo');
        }
    });
});

function cerrarLightbox() {
    document.getElementById('lightbox').classList.remove('activo');
}