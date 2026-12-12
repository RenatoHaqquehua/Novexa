/* =========================================================
   DATOS LOCALES (TALLERES PERUANOS)
   ========================================================= */
const TECH_WORKSHOPS = [
  {
    id: "w1",
    name: "Taller Bici & Electro Miraflores",
    district: "Miraflores",
    address: "Av. Larco 845, Miraflores",
    services: "Bicicletas y pequeños electrodomésticos",
    schedule: "08:30 - 19:30",
    labor: 35,
    parts: 15,
    time: "3 horas (mismo día)",
    conditions: "Garantía de 30 días. Diagnóstico gratis si apruebas la reparación."
  },
  {
    id: "w2",
    name: "Reparaciones El Tigre",
    district: "Lince",
    address: "Av. Arenales 1820, Lince",
    services: "Licuadoras, planchas, microondas",
    schedule: "09:00 - 19:00",
    labor: 25,
    parts: 12,
    time: "4 horas",
    conditions: "Pago contra entrega (Yape, Plin o efectivo)."
  },
  {
    id: "w3",
    name: "BiciServicio Los Andes",
    district: "Surco",
    address: "Av. Caminos del Inca 1120, Surco",
    services: "Frenos, cambios, afinamiento de bicicletas",
    schedule: "08:00 - 20:00",
    labor: 30,
    parts: 20,
    time: "2 horas",
    conditions: "Incluye calibración y lubricación básica."
  },
  {
    id: "w4",
    name: "Sastrería Doña Rosa",
    district: "Jesús María",
    address: "Jr. Horacio Urteaga 1340, Jesús María",
    services: "Cierres, bastas, ajustes de prendas",
    schedule: "09:30 - 18:30",
    labor: 18,
    parts: 7,
    time: "Mismo día",
    conditions: "Traer la prenda limpia. Ajustes express disponibles."
  },
  {
    id: "w5",
    name: "Taller Carlitos",
    district: "San Miguel",
    address: "Av. La Marina 2240, San Miguel",
    services: "Multiservicio: bicicletas, electrodomésticos y prendas",
    schedule: "09:00 - 19:00",
    labor: 22,
    parts: 10,
    time: "3 horas",
    conditions: "Revisión gratuita y explicación paso a paso."
  }
];

const BUSY_WORKSHOPS = [
  {
    id: "b1",
    name: "Taller Don Pepe",
    owner: "Sr. José 'Don Pepe' Quispe",
    district: "Surco",
    services: "Electrodomésticos y bicicletas",
    costLevel: "economico",
    costLabel: "S/ 35 prom.",
    timeLevel: "dia",
    timeLabel: "Mismo día (4h)",
    transportLevel: "avenida",
    transportLabel: "Cerca de Av. Benavides",
    schedule: "08:00 - 20:00",
    aiScore: 92,
    aiReason: "Excelente equilibrio entre tarifa económica y ubicación directa en avenida principal."
  },
  {
    id: "b2",
    name: "Reparaciones El Tigre",
    owner: "Ing. Marco Salazar",
    district: "Lince",
    services: "Pequeños electrodomésticos",
    costLevel: "economico",
    costLabel: "S/ 32 prom.",
    timeLevel: "2h",
    timeLabel: "Express (90 min)",
    transportLevel: "cerca",
    transportLabel: "A 7 min de tu zona",
    schedule: "08:30 - 19:30",
    aiScore: 96,
    aiReason: "Mínimo tiempo sin tu objeto (90 min) con costo económico y atención inmediata."
  },
  {
    id: "b3",
    name: "BiciServicio Los Andes",
    owner: "Carlos Huamán",
    district: "Miraflores",
    services: "Bicicletas urbanas y montaña",
    costLevel: "moderado",
    costLabel: "S/ 55 prom.",
    timeLevel: "2h",
    timeLabel: "Express (2h)",
    transportLevel: "domicilio",
    transportLabel: "Recojo y entrega a domicilio",
    schedule: "07:30 - 20:30",
    aiScore: 98,
    aiReason: "Ideal para agendas saturadas: recogen tu bicicleta en casa u oficina y la devuelven en 2 horas."
  },
  {
    id: "b4",
    name: "Sastrería Doña Rosa",
    owner: "Sra. Rosa Paredes",
    district: "Jesús María",
    services: "Prendas, cierres y costura rápida",
    costLevel: "economico",
    costLabel: "S/ 25 prom.",
    timeLevel: "2h",
    timeLabel: "Express (1h)",
    transportLevel: "cerca",
    transportLabel: "A 8 min caminando",
    schedule: "09:00 - 19:00",
    aiScore: 94,
    aiReason: "Entrega en 1 hora sin necesidad de desplazarte lejos."
  },
  {
    id: "b5",
    name: "Taller Carlitos Express",
    owner: "Carlos Mendoza",
    district: "San Miguel",
    services: "Multiservicio rápido",
    costLevel: "moderado",
    costLabel: "S/ 50 prom.",
    timeLevel: "dia",
    timeLabel: "Mismo día (5h)",
    transportLevel: "domicilio",
    transportLabel: "Recojo y entrega a domicilio",
    schedule: "08:00 - 20:00",
    aiScore: 95,
    aiReason: "No pierdes tiempo en tráfico gracias al servicio de recojo programado el mismo día."
  },
  {
    id: "b6",
    name: "ElectroHogar San Martín",
    owner: "Luis Fernández",
    district: "Pueblo Libre",
    services: "Pequeños electrodomésticos y repuestos",
    costLevel: "express",
    costLabel: "S/ 90 prom.",
    timeLevel: "24h",
    timeLabel: "24 horas garantizadas",
    transportLevel: "avenida",
    transportLabel: "Frente a Av. Bolívar",
    schedule: "08:30 - 19:00",
    aiScore: 88,
    aiReason: "Recomendado si requieres repuestos especializados con entrega garantizada en 24h."
  }
];

/* =========================================================
   NAVEGACIÓN DE PANTALLAS Y ACCESIBILIDAD GLOBAL
   ========================================================= */
const navTabs = document.querySelectorAll(".nav-tab");
const screens = document.querySelectorAll(".screen");

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = `screen-${tab.dataset.screen}`;

    navTabs.forEach((t) => {
      const isSelected = t === tab;
      t.classList.toggle("active", isSelected);
      t.setAttribute("aria-selected", String(isSelected));
    });

    screens.forEach((screen) => {
      const isTarget = screen.id === targetId;
      screen.classList.toggle("active", isTarget);
      screen.hidden = !isTarget;
    });
  });
});

// Toggle texto grande / normal
const btnFontSize = document.getElementById("btn-font-size");
btnFontSize.addEventListener("click", () => {
  const isLarge = document.documentElement.classList.toggle("large-text");
  btnFontSize.setAttribute("aria-pressed", String(isLarge));
  btnFontSize.textContent = isLarge ? "A- Normal" : "A+ Texto";
});

// Toggle colores adaptables (Claro -> Oscuro -> Alto Contraste)
const btnTheme = document.getElementById("btn-theme");
const themes = [
  { id: "light", label: "🎨 Claro" },
  { id: "dark", label: "🌙 Oscuro" },
  { id: "contrast", label: "◐ Contraste" }
];
let currentThemeIndex = 0;

btnTheme.addEventListener("click", () => {
  currentThemeIndex = (currentThemeIndex + 1) % themes.length;
  const activeTheme = themes[currentThemeIndex];
  document.documentElement.setAttribute("data-theme", activeTheme.id);
  btnTheme.textContent = activeTheme.label;
});

/* =========================================================
   PANTALLA 1: CON CONOCIMIENTO TECNOLÓGICO
   ========================================================= */
let techShowAll = false;
let techSelectedId = null;
let techFiltered = [...TECH_WORKSHOPS];

const techListEl = document.getElementById("tech-workshop-list");
const btnTechToggleMore = document.getElementById("btn-tech-toggle-more");
const techSearchForm = document.getElementById("tech-search-form");
const techLocationInput = document.getElementById("tech-location-input");
const btnTechReserve = document.getElementById("btn-tech-reserve");
const techReserveMsg = document.getElementById("tech-reserve-msg");

function renderTechWorkshops() {
  techListEl.innerHTML = "";
  const visibleItems = techShowAll ? techFiltered : techFiltered.slice(0, 2);

  if (visibleItems.length === 0) {
    techListEl.innerHTML = `<p class="muted-text">No se encontraron talleres en esa ubicación. Prueba con Miraflores, Surco, Lince o San Miguel.</p>`;
    btnTechToggleMore.classList.add("hidden");
    return;
  }

  visibleItems.forEach((w) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `workshop-card ${w.id === techSelectedId ? "selected" : ""}`;
    card.innerHTML = `
      <div class="workshop-top">
        <span class="workshop-name">${w.name}</span>
        <span class="tag-blue">${w.district}</span>
      </div>
      <p class="workshop-meta">${w.services}</p>
      <p class="workshop-meta">📍 ${w.address} · 🕒 ${w.schedule}</p>
    `;
    card.addEventListener("click", () => selectTechWorkshop(w.id));
    techListEl.appendChild(card);
  });

  if (techFiltered.length > 2) {
    btnTechToggleMore.classList.remove("hidden");
    btnTechToggleMore.textContent = techShowAll
      ? "Ver menos talleres"
      : `Ver más talleres (${techFiltered.length - 2} más)`;
  } else {
    btnTechToggleMore.classList.add("hidden");
  }
}

function selectTechWorkshop(id) {
  techSelectedId = id;
  const w = TECH_WORKSHOPS.find((item) => item.id === id);
  if (!w) return;

  document.getElementById("tech-budget-placeholder").classList.add("hidden");
  document.getElementById("tech-budget-details").classList.remove("hidden");

  document.getElementById("budget-workshop-name").textContent = w.name;
  document.getElementById("budget-workshop-schedule").textContent = w.schedule;
  document.getElementById("budget-labor").textContent = `S/ ${w.labor.toFixed(2)}`;
  document.getElementById("budget-parts").textContent = `S/ ${w.parts.toFixed(2)}`;
  document.getElementById("budget-time").textContent = w.time;
  document.getElementById("budget-conditions").textContent = w.conditions;
  document.getElementById("budget-total").textContent = `S/ ${(w.labor + w.parts).toFixed(2)}`;

  btnTechReserve.disabled = false;
  techReserveMsg.classList.add("hidden");
  renderTechWorkshops();
}

techSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = techLocationInput.value.trim().toLowerCase();
  techFiltered = TECH_WORKSHOPS.filter(
    (w) =>
      w.district.toLowerCase().includes(q) ||
      w.address.toLowerCase().includes(q) ||
      w.name.toLowerCase().includes(q)
  );
  techShowAll = false;
  renderTechWorkshops();
});

btnTechToggleMore.addEventListener("click", () => {
  techShowAll = !techShowAll;
  renderTechWorkshops();
});

btnTechReserve.addEventListener("click", () => {
  const w = TECH_WORKSHOPS.find((item) => item.id === techSelectedId);
  if (!w) return;
  const code = `RC-${Math.floor(1000 + Math.random() * 9000)}`;
  techReserveMsg.textContent = `✅ Cita reservada en ${w.name} (${w.address}). Código de atención: ${code}.`;
  techReserveMsg.classList.remove("hidden");
});

// Subida de foto (solo PNG o JPG) + Mejor opción automática
const photoInput = document.getElementById("tech-photo-input");
const photoPreview = document.getElementById("tech-photo-preview");
const photoStatus = document.getElementById("tech-photo-status");
const bestOptionWrapper = document.getElementById("tech-best-option-wrapper");
const btnTechGoLocation = document.getElementById("btn-tech-go-location");
const techMapFeedback = document.getElementById("tech-map-feedback");

photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  techMapFeedback.classList.add("hidden");

  if (!file) return;

  const validTypes = ["image/png", "image/jpeg"];
  const validExt = /\.(png|jpe?g)$/i.test(file.name);

  if (!validTypes.includes(file.type) || !validExt) {
    photoStatus.textContent = "Formato no válido. Solo se permiten archivos PNG o JPG.";
    photoStatus.className = "upload-status error";
    photoPreview.classList.add("hidden");
    bestOptionWrapper.classList.add("hidden");
    photoInput.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = (ev) => {
    photoPreview.src = ev.target.result;
    photoPreview.classList.remove("hidden");
  };
  reader.readAsDataURL(file);

  photoStatus.textContent = "Foto subida con éxito";
  photoStatus.className = "upload-status success";
  bestOptionWrapper.classList.remove("hidden");
});

btnTechGoLocation.addEventListener("click", () => {
  techMapFeedback.textContent =
    "📍 Abriendo ruta hacia Taller Bici & Electro Miraflores (Av. Larco 845, Miraflores — a 0.7 km).";
  techMapFeedback.classList.remove("hidden");
});

renderTechWorkshops();

/* =========================================================
   PANTALLA 2: SIN CONOCIMIENTO TECNOLÓGICO
   ========================================================= */
const simpleForm = document.getElementById("simple-form");
const simpleItem = document.getElementById("simple-item");
const simpleProblem = document.getElementById("simple-problem");
const simpleZone = document.getElementById("simple-zone");
const simpleTranscription = document.getElementById("simple-transcription");
const btnSimpleCarlitos = document.getElementById("btn-simple-carlitos");
const simpleMapFeedback = document.getElementById("simple-map-feedback");

function updateTranscription() {
  const itemText = simpleItem.value;
  const probText = simpleProblem.value.trim();
  const zoneText = simpleZone.value.trim();

  const probPart = probText
    ? `El problema es: "${probText}".`
    : "Necesito que el técnico revise qué tiene.";
  const zonePart = zoneText
    ? `Busco atención cerca de ${zoneText}.`
    : "Busco un taller cercano y fácil de ubicar.";

  simpleTranscription.innerHTML = `Necesito reparar <strong>${itemText}</strong>. ${probPart} ${zonePart}`;
}

[simpleItem, simpleProblem, simpleZone].forEach((el) => {
  el.addEventListener("input", updateTranscription);
  el.addEventListener("change", updateTranscription);
});

simpleForm.addEventListener("submit", (e) => {
  e.preventDefault();
  updateTranscription();
});

btnSimpleCarlitos.addEventListener("click", () => {
  simpleMapFeedback.textContent =
    "📍 Ruta lista hacia Taller Carlitos: Av. La Marina 2240, San Miguel (referencia: frente al parque principal).";
  simpleMapFeedback.classList.remove("hidden");
});

// Chatbot automático + Micrófono (Web Speech API)
const chatMessages = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const btnChatMic = document.getElementById("btn-chat-mic");
const micStatus = document.getElementById("mic-status");
const quickChips = document.querySelectorAll(".chip-btn");

function addChatBubble(text, sender) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${sender}`;
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(message) {
  const text = message.toLowerCase();
  if (text.includes("bicicleta") || text.includes("freno") || text.includes("llanta")) {
    return "Para tu bicicleta te recomiendo el Taller Carlitos. Revisan frenos, cadena y llantas en el mismo día sin necesidad de sacar cita complicada.";
  }
  if (text.includes("electro") || text.includes("prende") || text.includes("licuadora") || text.includes("plancha")) {
    return "No te preocupes. Desenchufa tu aparato y llévalo tal cual al Taller Carlitos. La revisión inicial no tiene costo y te dicen el precio antes de arreglarlo.";
  }
  if (text.includes("prenda") || text.includes("ropa") || text.includes("cierre") || text.includes("costura")) {
    return "Para arreglos de ropa, en el taller realizan cambios de cierre y bastas rápidas el mismo día. Solo llévala limpia.";
  }
  if (text.includes("llego") || text.includes("ubicacion") || text.includes("donde") || text.includes("carlitos")) {
    return "Taller Carlitos queda en Av. La Marina 2240, San Miguel. También puedes presionar el botón verde de la izquierda que dice '¿Ir a ubicación del Taller Carlitos?'.";
  }
  if (text.includes("cuesta") || text.includes("precio") || text.includes("costo")) {
    return "La revisión es gratuita. Una reparación sencilla suele costar entre S/ 20 y S/ 35, y siempre te avisan antes de cobrar.";
  }
  return "Entendido. Puedes escribir en el formulario de la izquierda qué objeto se malogró y presionar '¿Ir a ubicación del Taller Carlitos?' para recibir ayuda presencial sin complicaciones.";
}

function sendChatMessage(rawText) {
  const msg = rawText.trim();
  if (!msg) return;
  addChatBubble(msg, "user");
  chatInput.value = "";
  setTimeout(() => {
    addChatBubble(getBotReply(msg), "bot");
  }, 350);
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendChatMessage(chatInput.value);
});

quickChips.forEach((chip) => {
  chip.addEventListener("click", () => sendChatMessage(chip.dataset.prompt));
});

// Reconocimiento de voz con Web Speech API
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

btnChatMic.addEventListener("click", () => {
  if (!SpeechRecognition) {
    micStatus.textContent =
      "Tu navegador no admite dictado por voz directo. Puedes escribir o tocar los botones de ayuda rápida.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "es-PE";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  btnChatMic.classList.add("listening");
  micStatus.textContent = "🎙️ Escuchando... habla ahora sobre lo que necesitas reparar.";

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    micStatus.textContent = `Escuché: "${transcript}"`;
    sendChatMessage(transcript);
  };

  recognition.onerror = () => {
    micStatus.textContent = "No pude escucharte bien. Verifica el permiso del micrófono o intenta otra vez.";
  };

  recognition.onend = () => {
    btnChatMic.classList.remove("listening");
  };

  recognition.start();
});

/* =========================================================
   PANTALLA 3: DISPONIBILIDAD LIMITADA (TIEMPO AJUSTADO)
   ========================================================= */
const filterCost = document.getElementById("filter-cost");
const filterTime = document.getElementById("filter-time");
const filterTransport = document.getElementById("filter-transport");
const btnBusyReset = document.getElementById("btn-busy-reset");
const busyListEl = document.getElementById("busy-workshop-list");
const busyResultsCount = document.getElementById("busy-results-count");
const btnBusyContact = document.getElementById("btn-busy-contact");

const busyAiPanel = document.getElementById("busy-ai-panel");
const busyAiCard = document.getElementById("busy-ai-card");
const busyTrackingPanel = document.getElementById("busy-tracking-panel");
const btnAdvanceTrack = document.getElementById("btn-advance-track");

let busySelectedId = null;
let busyDecisionConfirmed = false;
let currentTrackStep = 1;

function getFilteredBusyWorkshops() {
  return BUSY_WORKSHOPS.filter((w) => {
    const okCost = filterCost.value === "all" || w.costLevel === filterCost.value;
    const okTime = filterTime.value === "all" || w.timeLevel === filterTime.value;
    const okTransport = filterTransport.value === "all" || w.transportLevel === filterTransport.value;
    return okCost && okTime && okTransport;
  });
}

function renderBusyAI(filtered) {
  if (busyDecisionConfirmed) return;

  const best = filtered.length > 0
    ? [...filtered].sort((a, b) => b.aiScore - a.aiScore)[0]
    : BUSY_WORKSHOPS[2];

  busyAiCard.innerHTML = `
    <span class="tag-green">Compatibilidad IA: ${best.aiScore}%</span>
    <h3>${best.name} (${best.district})</h3>
    <ul class="detail-list">
      <li><strong>Costo:</strong> ${best.costLabel}</li>
      <li><strong>Tiempo sin el objeto:</strong> ${best.timeLabel}</li>
      <li><strong>Transporte:</strong> ${best.transportLabel}</li>
      <li><strong>Horario:</strong> ${best.schedule}</li>
    </ul>
    <p class="justification"><strong>Análisis IA:</strong> ${best.aiReason}</p>
  `;
}

function renderBusyWorkshops() {
  const filtered = getFilteredBusyWorkshops();
  busyListEl.innerHTML = "";
  busyResultsCount.textContent = `Mostrando ${filtered.length} talleres adecuados`;

  if (filtered.length === 0) {
    busyListEl.innerHTML = `<p class="muted-text">Ningún taller coincide con esa combinación exacta. Restablece un filtro para ver opciones disponibles.</p>`;
  } else {
    filtered.forEach((w) => {
      const card = document.createElement("button");
      card.type = "button";
      card.disabled = busyDecisionConfirmed;
      card.className = `workshop-card ${w.id === busySelectedId ? "selected" : ""}`;
      card.innerHTML = `
        <div class="workshop-top">
          <span class="workshop-name">${w.name}</span>
          <span class="tag-blue">${w.district}</span>
        </div>
        <p class="workshop-meta">${w.services} · 🕒 ${w.schedule}</p>
        <div class="workshop-tags">
          <span class="tag-neutral">💰 ${w.costLabel}</span>
          <span class="tag-neutral">⏱️ ${w.timeLabel}</span>
          <span class="tag-neutral">🚌 ${w.transportLabel}</span>
        </div>
      `;
      card.addEventListener("click", () => {
        if (busyDecisionConfirmed) return;
        busySelectedId = w.id;
        btnBusyContact.disabled = false;
        renderBusyWorkshops();
      });
      busyListEl.appendChild(card);
    });
  }

  renderBusyAI(filtered);
}

[filterCost, filterTime, filterTransport].forEach((sel) => {
  sel.addEventListener("change", () => {
    if (busyDecisionConfirmed) return;
    renderBusyWorkshops();
  });
});

btnBusyReset.addEventListener("click", () => {
  if (busyDecisionConfirmed) return;
  filterCost.value = "all";
  filterTime.value = "all";
  filterTransport.value = "all";
  renderBusyWorkshops();
});

// Al confirmar comunicación, se oculta IA y SOLO queda el seguimiento
btnBusyContact.addEventListener("click", () => {
  const chosen = BUSY_WORKSHOPS.find((w) => w.id === busySelectedId);
  if (!chosen) return;

  busyDecisionConfirmed = true;
  filterCost.disabled = true;
  filterTime.disabled = true;
  filterTransport.disabled = true;
  btnBusyReset.disabled = true;
  btnBusyContact.disabled = true;
  btnBusyContact.textContent = "Comunicación iniciada con el dueño";

  // Oculta recomendación IA y deja únicamente el seguimiento
  busyAiPanel.classList.add("hidden");
  busyTrackingPanel.classList.remove("hidden");

  document.getElementById("track-workshop-name").textContent = `${chosen.name} (${chosen.district})`;
  document.getElementById("track-owner-name").textContent = chosen.owner;
  document.getElementById("track-eta").textContent = chosen.timeLabel;
  document.getElementById("track-code").textContent = `REP-${Math.floor(10000 + Math.random() * 90000)}`;

  renderBusyWorkshops();
});

// Botón para demostrar avance del seguimiento en exposición
btnAdvanceTrack.addEventListener("click", () => {
  const steps = document.querySelectorAll("#tracking-steps .step");
  if (currentTrackStep < steps.length - 1) {
    currentTrackStep += 1;
  }

  steps.forEach((stepEl, idx) => {
    stepEl.classList.remove("done", "current");
    const dot = stepEl.querySelector(".step-dot");
    if (idx < currentTrackStep) {
      stepEl.classList.add("done");
      dot.textContent = "✓";
    } else if (idx === currentTrackStep) {
      stepEl.classList.add("current");
      dot.textContent = idx === steps.length - 1 ? "✓" : String(idx + 1);
    } else {
      dot.textContent = String(idx + 1);
    }
  });

  if (currentTrackStep === steps.length - 1) {
    steps[currentTrackStep].classList.add("done");
    btnAdvanceTrack.textContent = "✅ Reparación completada";
    btnAdvanceTrack.disabled = true;
  }
});

renderBusyWorkshops();