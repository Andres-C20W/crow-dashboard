export function initQuotes() {
    const quotes = [
        "Pocos ven lo que somos, pero todos ven lo que aparentamos",
        "Lo que no me mata, me hará más fuerte",
        "El que engaña encontrará siempre a quien se deje engañar",
        "Es mucho más seguro ser temido que amado",
        "Un hombre que quiere ser bueno entre tantos que no lo son, labrará su ruina"
    ];

    const now = new Date();
    // Esto cambia la frase cada 24 horas
    const dayNumber = Math.floor(now.getTime() / (1000 * 60 * 60 * 24));
    const index = dayNumber % quotes.length;
    
    const quoteEl = document.getElementById("daily-quote");
    if (quoteEl) {
        quoteEl.textContent = quotes[index];
    }
}
