export function initCROW() {
    const input = document.getElementById('user-input');
    const display = document.getElementById('crow-display');
    const btn = document.getElementById('send-btn');

    function responder(mensaje) {
        const p = document.createElement('p');
        p.className = 'ia-msg';
        p.textContent = mensaje;
        display.appendChild(p);
        display.scrollTop = display.scrollHeight;
    }

    function enviarComando() {
        const texto = input.value.trim();
        if (texto === "") return;

        // Mostrar tu texto
        const userP = document.createElement('p');
        userP.style.color = "#888";
        userP.style.fontSize = "0.75rem";
        userP.textContent = "> " + texto;
        display.appendChild(userP);

        // Lógica temporal
        if(texto.toLowerCase().includes("hola")) {
            responder("Hola, señor. Sistema CROW operativo y reportando.");
        } else {
            responder("Comando recibido. Analizando datos...");
        }

        input.value = "";
    }

    btn.addEventListener('click', enviarComando);
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') enviarComando(); });
}
