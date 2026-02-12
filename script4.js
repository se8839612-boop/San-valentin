// ===== JUEGO 1: ATRAPA LOS CORAZONES =====
let puntosAtrapa = 0;
let juegoAtrapaActivo = false;
let intervaloAtrapa;

function iniciarAtrapa() {
    if (juegoAtrapaActivo) return;
    
    juegoAtrapaActivo = true;
    puntosAtrapa = 0;
    document.getElementById('puntos-atrapa').textContent = puntosAtrapa;
    
    const area = document.getElementById('area-atrapa');
    area.innerHTML = '';
    
    // Crear corazones cada segundo
    intervaloAtrapa = setInterval(crearCorazonCayendo, 1000);
    
    // Terminar después de 30 segundos
    setTimeout(() => {
        clearInterval(intervaloAtrapa);
        juegoAtrapaActivo = false;
        area.innerHTML = `
            <div style="text-align: center;">
                <h3>¡Juego Terminado!</h3>
                <p>Puntuación final: ${puntosAtrapa}</p>
                <button onclick="iniciarAtrapa()" class="btn-jugar">🔄 Jugar de Nuevo</button>
            </div>
        `;
    }, 30000);
}

function crearCorazonCayendo() {
    if (!juegoAtrapaActivo) return;
    
    const area = document.getElementById('area-atrapa');
    const corazon = document.createElement('div');
    corazon.className = 'corazon-cayendo';
    corazon.textContent = ['💖', '💕', '💗', '💝', '💘'][Math.floor(Math.random() * 5)];
    corazon.style.left = Math.random() * 90 + '%';
    corazon.style.animationDuration = (Math.random() * 2 + 2) + 's';
    
    corazon.onclick = function() {
        puntosAtrapa += 10;
        document.getElementById('puntos-atrapa').textContent = puntosAtrapa;
        this.style.transform = 'scale(1.5)';
        this.style.opacity = '0';
        setTimeout(() => this.remove(), 200);
    };
    
    area.appendChild(corazon);
    
    // Eliminar si no se hace clic
    setTimeout(() => {
        if (corazon.parentNode) corazon.remove();
    }, 4000);
}

// ===== JUEGO 2: MEMORIA DEL AMOR =====
const emojis = ['❤️', '💕', '💖', '💗', '💝', '💘', '🌹', '💋'];
let cartas = [];
let cartaVolteada = null;
let movimientos = 0;
let paresEncontrados = 0;

function iniciarMemoria() {
    const tablero = document.getElementById('tablero-memoria');
    tablero.innerHTML = '';
    movimientos = 0;
    paresEncontrados = 0;
    document.getElementById('movimientos-memoria').textContent = movimientos;
    cartaVolteada = null;
    
    // Crear pares de cartas
    const parejas = [...emojis, ...emojis];
    parejas.sort(() => Math.random() - 0.5);
    
    parejas.forEach((emoji, index) => {
        const carta = document.createElement('div');
        carta.className = 'carta-memoria';
        carta.dataset.emoji = emoji;
        carta.dataset.index = index;
        carta.textContent = '?';
        
        carta.onclick = () => voltearCarta(carta);
        tablero.appendChild(cartas[index] = carta);
    });
}

function voltearCarta(carta) {
    if (carta.classList.contains('volteada') || carta.classList.contains('acertada')) return;
    
    carta.classList.add('volteada');
    carta.textContent = carta.dataset.emoji;
    
    if (!cartaVolteada) {
        cartaVolteada = carta;
    } else {
        movimientos++;
        document.getElementById('movimientos-memoria').textContent = movimientos;
        
        if (cartaVolteada.dataset.emoji === carta.dataset.emoji) {
            // Par encontrado
            cartaVolteada.classList.add('acertada');
            carta.classList.add('acertada');
            cartaVolteada = null;
            paresEncontrados++;
            
            if (paresEncontrados === emojis.length) {
                setTimeout(() => {
                    alert(`¡Felicidades! Completaste el juego en ${movimientos} movimientos`);
                }, 500);
            }
        } else {
            // No coinciden
            const cartaAnterior = cartaVolteada;
            cartaVolteada = null;
            
            setTimeout(() => {
                cartaAnterior.classList.remove('volteada');
                cartaAnterior.textContent = '?';
                carta.classList.remove('volteada');
                carta.textContent = '?';
            }, 1000);
        }
    }
}

// ===== JUEGO 3: RULETA DEL AMOR =====
function girarRuleta() {
    const ruleta = document.getElementById('ruleta');
    const resultado = document.getElementById('resultado-ruleta');
    const giros = Math.random() * 360 + 720; // Mínimo 2 vueltas
    
    ruleta.style.transform = `rotate(${giros}deg)`;
    
    resultado.classList.remove('visible');
    
    setTimeout(() => {
        const opciones = ['un Beso 💋', 'un Abrazo 🤗', 'un Regalo 💝', 'una Flor 🌹', 'una Carta 💌', 'un Chocolate 🍫'];
        const indice = Math.floor(((giros % 360) / 60));
        const seleccion = opciones[indice];
        
        resultado.innerHTML = `¡Te toca darle <strong>${seleccion}</strong> a tu amor!`;
        resultado.classList.add('visible');
    }, 4000);
}

// ===== JUEGO 4: CALCULADORA DEL AMOR =====
function calcularAmor() {
    const nombre1 = document.getElementById('nombre1').value.toLowerCase().trim();
    const nombre2 = document.getElementById('nombre2').value.toLowerCase().trim();
    const resultadoDiv = document.getElementById('resultado-amor');
    
    if (!nombre1 || !nombre2) {
        alert('Por favor, ingresa ambos nombres 💕');
        return;
    }
    
    // Algoritmo "mágico" de compatibilidad
    const combinacion = nombre1 + nombre2;
    let hash = 0;
    for (let i = 0; i < combinacion.length; i++) {
        hash = ((hash << 5) - hash) + combinacion.charCodeAt(i);
        hash = hash & hash;
    }
    
    const porcentaje = Math.abs(hash % 101);
    
    let mensaje = '';
    if (porcentaje >= 90) mensaje = '¡Almas gemelas! 💑✨';
    else if (porcentaje >= 70) mensaje = '¡Gran conexión! 💕';
    else if (porcentaje >= 50) mensaje = 'Hay química entre ustedes 💘';
    else if (porcentaje >= 30) mensaje = 'Necesitan más tiempo juntos 🤔';
    else mensaje = 'El amor todo lo puede... 💪';
    
    resultadoDiv.innerHTML = `
        <div class="porcentaje-amor">${porcentaje}%</div>
        <div class="mensaje-amor">${mensaje}</div>
    `;
    resultadoDiv.classList.add('visible');
    
    // Crear corazones de celebración
    crearCorazonCelebracion();
}

function crearCorazonCelebracion() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const corazon = document.createElement('div');
            corazon.textContent = '💖';
            corazon.style.position = 'fixed';
            corazon.style.left = Math.random() * 100 + '%';
            corazon.style.top = '100%';
            corazon.style.fontSize = '2rem';
            corazon.style.pointerEvents = 'none';
            corazon.style.zIndex = '9999';
            corazon.style.animation = 'flotarCelebracion 2s ease-out forwards';
            
            document.body.appendChild(corazon);
            setTimeout(() => corazon.remove(), 2000);
        }, i * 100);
    }
}

// Agregar animación
const style = document.createElement('style');
style.textContent = `
    @keyframes flotarCelebracion {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Inicializar memoria al cargar
document.addEventListener('DOMContentLoaded', iniciarMemoria);