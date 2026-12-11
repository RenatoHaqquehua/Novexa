// Navegación entre las tres pantallas (segmentos)
const navButtons = document.querySelectorAll(".nav-btn");
const screens = document.querySelectorAll(".screen");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4500);
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target;
    navButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    screens.forEach((s) => {
      s.hidden = s.id !== targetId;
    });
  });
});

// =========================================================
// PANTALLA 1: GLOSARIO, VALIDADOR PREVIO Y MENTOR IA
// =========================================================
const glossaryDefinitions = {
  Scrum: "Scrum: forma de organizar el trabajo en equipo mediante entregas cortas (sprints) y reuniones breves de avance.",
  Wireframe: "Wireframe: boceto sencillo que muestra la estructura de una pantalla antes del diseño visual final.",
  KPI: "KPI: indicador numérico usado para medir si una tarea o producto cumple su objetivo."
};

const glossaryBox = document.getElementById("glossaryBox");
document.querySelectorAll(".glossary-term").forEach((btn) => {
  btn.addEventListener("click", () => {
    const term = btn.dataset.term;
    glossaryBox.textContent = glossaryDefinitions[term];
    glossaryBox.hidden = false;
  });
});

const confirmFigmaCheck = document.getElementById("confirmFigmaCheck");
const reqFigmaItem = document.getElementById("reqFigmaItem");
const applySeg1Btn = document.getElementById("applySeg1Btn");

confirmFigmaCheck.addEventListener("change", () => {
  if (confirmFigmaCheck.checked) {
    reqFigmaItem.textContent = "✔ Requisito indispensable: Portafolio básico en Figma (Validado)";
    reqFigmaItem.className = "req-ok";
    applySeg1Btn.disabled = false;
    applySeg1Btn.textContent = "Postular ahora";
  } else {
    reqFigmaItem.textContent = "✖ Requisito indispensable: Portafolio básico en Figma (Pendiente en tu perfil)";
    reqFigmaItem.className = "req-missing";
    applySeg1Btn.disabled = true;
    applySeg1Btn.textContent = "Postular ahora (requiere validar requisitos)";
  }
});

applySeg1Btn.addEventListener("click", () => {
  applySeg1Btn.disabled = true;
  applySeg1Btn.textContent = "Postulación enviada ✔";
  showToast("Confirmación inmediata: Tu postulación a Practicante UX/UI fue registrada (Código #CE-1042).");
});

document.getElementById("saveJobBtn").addEventListener("click", (e) => {
  e.target.textContent = "Guardada ✔";
  document.getElementById("savedList").innerHTML =
    "<strong>Recordatorios activos:</strong> Practicante UX/UI (cierra en 2 días) · Beca SQL (viernes 18:00).";
  showToast("Oferta guardada con alerta automática 24 horas antes del cierre.");
});

document.getElementById("toggleAiWhy1").addEventListener("click", () => {
  const box = document.getElementById("aiWhyBox1");
  box.hidden = !box.hidden;
});

document.getElementById("goalSelect").addEventListener("change", (e) => {
  document.getElementById("goalLabel").textContent = e.target.value;
  showToast(`Ruta de Mentor IA actualizada manualmente para: ${e.target.value}.`);
});

document.querySelectorAll(".dismiss-course").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.target.closest("li").remove();
    showToast("Recomendación descartada. La IA ajustará futuras sugerencias.");
  });
});

// =========================================================
// PANTALLA 2: IA EXPLICABLE, 1-CLIC Y PRIVACIDAD
// =========================================================
const wSalary = document.getElementById("wSalary");
const wRemote = document.getElementById("wRemote");
const wGrowth = document.getElementById("wGrowth");

function updateAiMatches() {
  const s = Number(wSalary.value);
  const r = Number(wRemote.value);
  const g = Number(wGrowth.value);
  const total = s + r + g || 1;

  document.getElementById("wSalaryVal").textContent = `${Math.round((s / total) * 100)}%`;
  document.getElementById("wRemoteVal").textContent = `${Math.round((r / total) * 100)}%`;
  document.getElementById("wGrowthVal").textContent = `${Math.round((g / total) * 100)}%`;

  // Puntajes ilustrativos ponderados según atributos de cada oferta
  const scoreA = Math.round((95 * s + 98 * r + 82 * g) / total);
  const scoreB = Math.round((84 * s + 65 * r + 96 * g) / total);
  const scoreC = Math.round((76 * s + 95 * r + 70 * g) / total);

  document.getElementById("matchA").textContent = `${scoreA}%`;
  document.getElementById("matchB").textContent = `${scoreB}%`;
  document.getElementById("matchC").textContent = `${scoreC}%`;
}

[wSalary, wRemote, wGrowth].forEach((input) => input.addEventListener("input", updateAiMatches));

document.getElementById("toggleAiWhy2").addEventListener("click", () => {
  const box = document.getElementById("aiWhyBox2");
  box.hidden = !box.hidden;
});

document.querySelectorAll(".quick-apply").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.disabled = true;
    btn.textContent = "Postulado ✔";
    showToast(`Postulación en 1 clic registrada para "${btn.dataset.job}" usando tu perfil precargado.`);
  });
});

document.querySelectorAll(".privacy-toggle").forEach((toggle) => {
  toggle.addEventListener("change", () => {
    showToast("Preferencia de privacidad actualizada inmediatamente.");
  });
});

// =========================================================
// PANTALLA 3: ACCESIBILIDAD, VOZ + IA Y FILTROS CLAROS
// =========================================================
document.getElementById("btnLargeText").addEventListener("click", (e) => {
  const active = document.body.classList.toggle("large-text");
  e.target.setAttribute("aria-pressed", String(active));
});

document.getElementById("btnHighContrast").addEventListener("click", (e) => {
  const active = document.body.classList.toggle("high-contrast");
  e.target.setAttribute("aria-pressed", String(active));
});

document.getElementById("btnReadAloud").addEventListener("click", () => {
  const text = "Pantalla de reconversión laboral. Paso uno: cuéntanos con tu voz o por escrito qué sabes hacer y verifica las habilidades detectadas. Paso dos: explora sectores compatibles en lenguaje claro.";
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    showToast("Lectura en voz alta activada.");
  } else {
    showToast("Lectura simulada: tu navegador no tiene síntesis de voz habilitada.");
  }
});

// Simulación de entrada por voz + extracción editable
document.getElementById("voiceSimBtn").addEventListener("click", () => {
  const status = document.getElementById("voiceStatus");
  const textarea = document.getElementById("expTextarea");
  status.textContent = "Escuchando simulación de voz...";
  setTimeout(() => {
    textarea.value = "Trabajé 6 años atendiendo clientes en mostrador, coordinando envíos de pedidos y llevando control diario de inventario.";
    status.textContent = "Transcripción lista. Revisa o edita las habilidades detectadas abajo.";
    showToast("Voz transcrita. Puedes modificar el texto y las etiquetas antes de buscar.");
  }, 700);
});

const skillChips = document.getElementById("skillChips");
skillChips.addEventListener("click", (e) => {
  if (e.target.classList.contains("chip-del")) {
    e.target.closest(".chip").remove();
    showToast("Habilidad eliminada de tu perfil de búsqueda.");
  }
});

document.getElementById("addSkillBtn").addEventListener("click", () => {
  const input = document.getElementById("newSkillInput");
  const val = input.value.trim();
  if (!val) return;
  const span = document.createElement("span");
  span.className = "chip";
  span.innerHTML = `${val} <button class="chip-del" aria-label="Quitar habilidad">×</button>`;
  skillChips.appendChild(span);
  input.value = "";
  showToast(`Habilidad "${val}" agregada manualmente.`);
});

// Filtros en lenguaje claro
const plainModality = document.getElementById("plainModality");
const plainSalary = document.getElementById("plainSalary");
const sectorCards = document.querySelectorAll(".sector-card");

function filterSectors() {
  const mod = plainModality.value;
  const minSal = Number(plainSalary.value);

  sectorCards.forEach((card) => {
    const matchMod = mod === "todos" || card.dataset.modality === mod;
    const matchSal = Number(card.dataset.salary) >= minSal;
    card.hidden = !(matchMod && matchSal);
  });
}

plainModality.addEventListener("change", filterSectors);
plainSalary.addEventListener("change", filterSectors);

document.querySelectorAll(".explore-sector").forEach((btn) => {
  btn.addEventListener("click", () => {
    showToast(`Mostrando vacantes en lenguaje claro para el sector: ${btn.dataset.sector}.`);
  });
});
