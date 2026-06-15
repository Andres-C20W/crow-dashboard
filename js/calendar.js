export function initCalendar() {
    const table = document.getElementById("schedule");
    const titleEl = document.getElementById("calendar-title");
    if (!table) return;

    const MONTHS = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    const COLORS = [
        { label: "Azul",    bg: "#1a3a5c", dot: "#4fc3f7" },
        { label: "Verde",   bg: "#1a3a2a", dot: "#69f0ae" },
        { label: "Rojo",    bg: "#3a1a1a", dot: "#ff5252" },
        { label: "Amarillo",bg: "#3a3a1a", dot: "#ffd740" },
        { label: "Morado",  bg: "#2a1a3a", dot: "#ce93d8" },
    ];

    const today = new Date();
    let currentYear = today.getFullYear();
    let currentMonth = today.getMonth();

    // Actualiza el título con mes y año
    function updateTitle() {
        if (titleEl) {
            titleEl.textContent = `${MONTHS[currentMonth]} ${currentYear}`;
        }
    }

    function renderCalendar() {
        table.innerHTML = "";
        updateTitle();

        // Encabezado días
        const headerRow = document.createElement("tr");
        ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"].forEach(d => {
            const th = document.createElement("th");
            th.textContent = d;
            headerRow.appendChild(th);
        });
        table.appendChild(headerRow);

        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const prevDays = new Date(currentYear, currentMonth, 0).getDate();
        let day = 1;
        let nextDay = 1;

        for (let i = 0; i < 6; i++) {
            const row = document.createElement("tr");
            for (let j = 0; j < 7; j++) {
                const cell = document.createElement("td");
                let currentDay;
                let isCurrentMonth = true;

                if (i === 0 && j < firstDay) {
                    currentDay = prevDays - firstDay + j + 1;
                    cell.style.opacity = "0.3";
                    isCurrentMonth = false;
                } else if (day <= daysInMonth) {
                    currentDay = day;
                    if (
                        day === today.getDate() &&
                        currentMonth === today.getMonth() &&
                        currentYear === today.getFullYear()
                    ) {
                        cell.classList.add("today");
                    }
                    day++;
                } else {
                    currentDay = nextDay++;
                    cell.style.opacity = "0.3";
                    isCurrentMonth = false;
                }

                const number = document.createElement("div");
                number.className = "day-number";
                number.textContent = currentDay;
                cell.appendChild(number);

                if (isCurrentMonth) {
                    const key = `crow-cal-${currentYear}-${currentMonth}-${currentDay}`;
                    const saved = JSON.parse(localStorage.getItem(key) || "[]");

                    const content = document.createElement("div");
                    content.className = "cell-content";

                    // Renderizar notas guardadas
                    saved.forEach((nota, idx) => {
                        const color = COLORS[nota.color] || COLORS[0];
                        const tag = document.createElement("div");
                        tag.className = "note-tag";
                        tag.style.background = color.bg;
                        tag.style.borderLeft = `3px solid ${color.dot}`;
                        tag.innerHTML = `<span>${nota.text}</span><button class="del-note" data-idx="${idx}">✕</button>`;
                        tag.querySelector(".del-note").addEventListener("click", (e) => {
                            e.stopPropagation();
                            saved.splice(idx, 1);
                            localStorage.setItem(key, JSON.stringify(saved));
                            renderCalendar();
                        });
                        content.appendChild(tag);
                    });

                    cell.appendChild(content);

                    // Click para agregar nota
                    cell.addEventListener("click", () => {
                        openNoteModal(key, saved, currentDay, currentMonth, currentYear);
                    });
                }

                row.appendChild(cell);
            }
            table.appendChild(row);

            // Si ya no hay más días y estamos en la última fila vacía, no la mostremos
            if (day > daysInMonth && i >= 3) {
                let allEmpty = true;
                for (let j = 0; j < 7; j++) {
                    if (i === 0 && j < firstDay) continue;
                    if (day - 1 <= daysInMonth) { allEmpty = false; break; }
                }
            }
        }
    }

    // Modal para agregar nota
    function openNoteModal(key, saved, day, month, year) {
        const existing = document.getElementById("crow-note-modal");
        if (existing) existing.remove();

        const MONTHS_ES = [
            "Enero","Febrero","Marzo","Abril","Mayo","Junio",
            "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"
        ];

        const modal = document.createElement("div");
        modal.id = "crow-note-modal";
        modal.innerHTML = `
            <div class="modal-backdrop"></div>
            <div class="modal-box">
                <h3>${day} de ${MONTHS_ES[month]}, ${year}</h3>
                <input type="text" id="note-input" placeholder="Escribe una nota..." autocomplete="off">
                <div class="color-picker">
                    ${COLORS.map((c, i) => `
                        <div class="color-opt ${i === 0 ? 'selected' : ''}" data-idx="${i}"
                            style="background:${c.bg}; border: 2px solid ${c.dot};">
                        </div>
                    `).join("")}
                </div>
                <div class="modal-btns">
                    <button id="save-note">Guardar</button>
                    <button id="cancel-note">Cancelar</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        let selectedColor = 0;
        modal.querySelectorAll(".color-opt").forEach(opt => {
            opt.addEventListener("click", () => {
                modal.querySelectorAll(".color-opt").forEach(o => o.classList.remove("selected"));
                opt.classList.add("selected");
                selectedColor = parseInt(opt.dataset.idx);
            });
        });

        const noteInput = modal.querySelector("#note-input");
        noteInput.focus();

        modal.querySelector("#save-note").addEventListener("click", () => {
            const text = noteInput.value.trim();
            if (!text) return;
            saved.push({ text, color: selectedColor });
            localStorage.setItem(key, JSON.stringify(saved));
            modal.remove();
            renderCalendar();
        });

        noteInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") modal.querySelector("#save-note").click();
            if (e.key === "Escape") modal.remove();
        });

        modal.querySelector("#cancel-note").addEventListener("click", () => modal.remove());
        modal.querySelector(".modal-backdrop").addEventListener("click", () => modal.remove());
    }

    // Navegación meses
    const prevBtn = document.getElementById("cal-prev");
    const nextBtn = document.getElementById("cal-next");

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            currentMonth--;
            if (currentMonth < 0) { currentMonth = 11; currentYear--; }
            renderCalendar();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            currentMonth++;
            if (currentMonth > 11) { currentMonth = 0; currentYear++; }
            renderCalendar();
        });
    }

    renderCalendar();
}