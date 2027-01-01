
const $ = id => document.getElementById(id);

const read = key => {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// DATA
function todayKey() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")
  ].join("-");
}

$("today").textContent = new Intl.DateTimeFormat("pt-PT", {
  weekday: "long",
  day: "numeric",
  month: "long"
}).format(new Date());

// BIBLIOTECA DE EXERCÍCIOS
const exerciseLibrary = [
  // PEITO
  { name: "Chest Press", muscle: "Peito", equipment: "Máquina", secondary: "Tríceps e ombros", description: "Empurra as pegas para a frente e regressa lentamente à posição inicial." },
  { name: "Peck Deck", muscle: "Peito", equipment: "Máquina", secondary: "Ombros", description: "Junta os braços à frente do peito, mantendo o movimento controlado." },
  { name: "Supino com barra", muscle: "Peito", equipment: "Barra", secondary: "Tríceps e ombros", description: "Baixa a barra até ao peito e empurra novamente para cima." },
  { name: "Supino com halteres", muscle: "Peito", equipment: "Halteres", secondary: "Tríceps e ombros", description: "Empurra os halteres para cima e controla a descida." },
  { name: "Flexões", muscle: "Peito", equipment: "Peso corporal", secondary: "Tríceps e ombros", description: "Mantém o corpo alinhado e aproxima o peito do chão." },
  { name: "Crossover", muscle: "Peito", equipment: "Cabos", secondary: "Ombros", description: "Puxa as pegas dos cabos uma em direção à outra." },

  // COSTAS
  { name: "Lat Pulldown", muscle: "Costas", equipment: "Máquina", secondary: "Bíceps", description: "Puxa a barra em direção à parte superior do peito." },
  { name: "Remada sentada", muscle: "Costas", equipment: "Cabos", secondary: "Bíceps", description: "Puxa a pega em direção ao abdómen, mantendo as costas estáveis." },
  { name: "Remada com halter", muscle: "Costas", equipment: "Halteres", secondary: "Bíceps", description: "Puxa o halter em direção à anca, sem rodar o tronco." },
  { name: "Remada com barra", muscle: "Costas", equipment: "Barra", secondary: "Bíceps", description: "Inclina o tronco e puxa a barra em direção ao abdómen." },
  { name: "Pull-up", muscle: "Costas", equipment: "Peso corporal", secondary: "Bíceps", description: "Puxa o corpo até o queixo ultrapassar a barra." },
  { name: "Straight Arm Pulldown", muscle: "Costas", equipment: "Cabos", secondary: "Ombros", description: "Mantém os braços quase esticados e puxa a barra até às coxas." },

  // OMBROS
  { name: "Shoulder Press", muscle: "Ombros", equipment: "Máquina", secondary: "Tríceps", description: "Empurra as pegas para cima e baixa de forma controlada." },
  { name: "Elevações laterais", muscle: "Ombros", equipment: "Halteres", secondary: "Trapézio", description: "Eleva os braços lateralmente até aproximadamente à altura dos ombros." },
  { name: "Elevação frontal", muscle: "Ombros", equipment: "Halteres", secondary: "Peito", description: "Eleva os halteres à frente do corpo até à altura dos ombros." },
  { name: "Face Pull", muscle: "Ombros", equipment: "Cabos", secondary: "Costas", description: "Puxa a corda em direção ao rosto, afastando as mãos." },
  { name: "Desenvolvimento com barra", muscle: "Ombros", equipment: "Barra", secondary: "Tríceps", description: "Empurra a barra para cima sem arquear excessivamente as costas." },

  // BÍCEPS
  { name: "Bicep Curl", muscle: "Bíceps", equipment: "Halteres", secondary: "Antebraços", description: "Dobra os cotovelos e aproxima os halteres dos ombros." },
  { name: "Hammer Curl", muscle: "Bíceps", equipment: "Halteres", secondary: "Antebraços", description: "Faz a flexão dos cotovelos mantendo as palmas das mãos viradas uma para a outra." },
  { name: "Curl com barra", muscle: "Bíceps", equipment: "Barra", secondary: "Antebraços", description: "Levanta a barra sem balançar o tronco." },
  { name: "Curl na polia", muscle: "Bíceps", equipment: "Cabos", secondary: "Antebraços", description: "Puxa a pega em direção aos ombros." },

  // TRÍCEPS
  { name: "Triceps Pushdown", muscle: "Tríceps", equipment: "Cabos", secondary: "Tríceps", description: "Empurra a barra para baixo mantendo os cotovelos junto ao corpo." },
  { name: "Extensão de tríceps", muscle: "Tríceps", equipment: "Halteres", secondary: "Tríceps", description: "Estende os braços acima da cabeça e controla a descida." },
  { name: "Triceps Dip", muscle: "Tríceps", equipment: "Peso corporal", secondary: "Peito e ombros", description: "Dobra os cotovelos e baixa o corpo de forma controlada." },
  { name: "Tríceps na máquina", muscle: "Tríceps", equipment: "Máquina", secondary: "Tríceps", description: "Empurra as pegas até estender os braços." },

  // PERNAS
  { name: "Leg Press", muscle: "Pernas", equipment: "Máquina", secondary: "Glúteos", description: "Empurra a plataforma sem bloquear os joelhos." },
  { name: "Leg Extension", muscle: "Pernas", equipment: "Máquina", secondary: "Quadríceps", description: "Estende os joelhos e baixa lentamente." },
  { name: "Leg Curl", muscle: "Pernas", equipment: "Máquina", secondary: "Isquiotibiais", description: "Dobra os joelhos contra a resistência da máquina." },
  { name: "Agachamento", muscle: "Pernas", equipment: "Peso corporal", secondary: "Glúteos", description: "Dobra as ancas e os joelhos mantendo o tronco estável." },
  { name: "Agachamento com barra", muscle: "Pernas", equipment: "Barra", secondary: "Glúteos", description: "Desce de forma controlada e mantém os pés apoiados." },
  { name: "Agachamento com halteres", muscle: "Pernas", equipment: "Halteres", secondary: "Glúteos", description: "Segura os halteres e executa o agachamento com controlo." },
  { name: "Hip Thrust", muscle: "Pernas", equipment: "Barra", secondary: "Glúteos", description: "Eleva a anca até alinhar o tronco com as coxas." },
  { name: "Calf Raise", muscle: "Pernas", equipment: "Máquina", secondary: "Gémeos", description: "Eleva os calcanhares e baixa lentamente." },
  { name: "Lunge", muscle: "Pernas", equipment: "Peso corporal", secondary: "Glúteos", description: "Dá um passo à frente e baixa o corpo mantendo o equilíbrio." },
  { name: "Peso morto romeno", muscle: "Pernas", equipment: "Halteres", secondary: "Glúteos e costas", description: "Leva a anca para trás, mantendo as costas neutras." },

  // ABDOMINAIS
  { name: "Crunch", muscle: "Abdominais", equipment: "Peso corporal", secondary: "Abdominais", description: "Eleva ligeiramente os ombros contraindo os abdominais." },
  { name: "Prancha", muscle: "Abdominais", equipment: "Peso corporal", secondary: "Core", description: "Mantém o corpo alinhado e contrai o abdómen." },
  { name: "Elevação de pernas", muscle: "Abdominais", equipment: "Peso corporal", secondary: "Flexores da anca", description: "Eleva as pernas controladamente sem balançar o tronco." },
  { name: "Abdominal na polia", muscle: "Abdominais", equipment: "Cabos", secondary: "Core", description: "Faz a flexão do tronco contra a resistência da polia." },
  { name: "Abdominal na máquina", muscle: "Abdominais", equipment: "Máquina", secondary: "Core", description: "Aproxima o tronco das pernas contra a resistência." }
];

// NAVEGAÇÃO
function show(page) {
  document.querySelectorAll("main").forEach(el => {
    el.classList.add("hidden");
  });

  if (page === "inicio") {
    document.querySelector("body > main").classList.remove("hidden");
  } else {
    const target = document.getElementById(page);
    if (target) target.classList.remove("hidden");
  }

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => show(button.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => show(button.dataset.go));
});

// PESQUISA E FILTROS DA BIBLIOTECA
function renderLibrary() {
  const search = $("exerciseSearch").value.trim().toLowerCase();
  const muscle = $("muscleFilter").value;
  const equipment = $("equipmentFilter").value;

  const filtered = exerciseLibrary.filter(exercise => {
    const matchesSearch =
      exercise.name.toLowerCase().includes(search) ||
      exercise.muscle.toLowerCase().includes(search);

    const matchesMuscle =
      muscle === "todos" || exercise.muscle === muscle;

    const matchesEquipment =
      equipment === "todos" || exercise.equipment === equipment;

    return matchesSearch && matchesMuscle && matchesEquipment;
  });

  const container = $("exerciseLibrary");

  if (!filtered.length) {
    container.innerHTML = '<div class="empty">Não foram encontrados exercícios com estes filtros.</div>';
    return;
  }

  container.innerHTML = filtered.map(exercise => {
    const index = exerciseLibrary.indexOf(exercise);

    return `
      <article class="exercise-card">
        <div class="exercise-card-info">
          <span class="exercise-muscle">${exercise.muscle}</span>
          <h4>${escapeHtml(exercise.name)}</h4>
          <p>${escapeHtml(exercise.description)}</p>
          <small>Equipamento: ${exercise.equipment}</small>
          <small>Músculos secundários: ${exercise.secondary}</small>
        </div>
        <button class="exercise-add" data-library-index="${index}">
          + Adicionar
        </button>
      </article>
    `;
  }).join("");
}

$("exerciseSearch").addEventListener("input", renderLibrary);
$("muscleFilter").addEventListener("change", renderLibrary);
$("equipmentFilter").addEventListener("change", renderLibrary);

// ADICIONAR EXERCÍCIO DA BIBLIOTECA
$("exerciseLibrary").addEventListener("click", event => {
  const button = event.target.closest("[data-library-index]");
  if (!button) return;

  const exercise = exerciseLibrary[Number(button.dataset.libraryIndex)];

  $("exercise").value = exercise.name;
  $("sets").value = 3;
  $("reps").value = 10;
  $("load").value = "";

  $("exercise").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

// CONTAGEM DE TREINOS DA SEMANA
function countWeeklyWorkouts(exercises) {
  const now = new Date();
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  const day = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - day);

  const dates = exercises
    .filter(x => x.date)
    .map(x => x.date)
    .filter(date => {
      const d = new Date(date + "T12:00:00");
      return d >= start && d <= now;
    });

  return new Set(dates).size;
}

// EXERCÍCIOS REGISTADOS
function renderExercises() {
  const a = read("ft-exercises");

  $("exerciseCount").textContent = a.length + " registos";

  $("exerciseList").innerHTML = a.length
    ? a.slice().reverse().map(x => `
      <div class="record">
        <div>
          <b>${escapeHtml(x.name)}</b>
          <small>${x.sets} séries × ${x.reps} repetições</small>
          <small>${x.date ? new Date(x.date + "T12:00:00").toLocaleDateString("pt-PT") : "Registo anterior"}</small>
        </div>
        <strong>${x.load} kg</strong>
      </div>
    `).join("")
    : '<div class="empty">Ainda não tens exercícios registados.</div>';

  $("workoutValue").textContent = countWeeklyWorkouts(a);
}

// ALIMENTAÇÃO
function renderMeals() {
  const a = read("ft-meals");

  $("calorieTotal").textContent = Math.round(
    a.reduce((s, x) => s + x.cal, 0)
  );

  $("proteinTotal").textContent = Math.round(
    a.reduce((s, x) => s + x.pro, 0)
  ) + " g";

  $("mealList").innerHTML = a.length
    ? a.slice().reverse().map(x => `
      <div class="record">
        <div>
          <b>${escapeHtml(x.name)}</b>
          <small>${x.cal} kcal · ${x.pro} g proteína</small>
        </div>
      </div>
    `).join("")
    : '<div class="empty">Ainda não adicionaste refeições.</div>';
}

// PESO
function renderWeights() {
  const a = read("ft-weights");

  $("weightList").innerHTML = a.length
    ? a.slice().reverse().map(x => `
      <div class="record">
        <div><b>${escapeHtml(x.date)}</b></div>
        <strong>${x.value} kg</strong>
      </div>
    `).join("")
    : '<div class="empty">Ainda não existem registos.</div>';

  $("weightValue").textContent = a.length
    ? a[a.length - 1].value + " kg"
    : "— kg";
}

// SEGURANÇA DO TEXTO
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

// GUARDAR EXERCÍCIO
$("addExercise").onclick = () => {
  const name = $("exercise").value.trim();
  const sets = Number($("sets").value);
  const reps = Number($("reps").value);
  const load = Number($("load").value) || 0;

  if (!name) return alert("Escreve o nome do exercício.");
  if (!Number.isInteger(sets) || sets < 1) return alert("Indica séries válidas.");
  if (!Number.isInteger(reps) || reps < 1) return alert("Indica repetições válidas.");
  if (load < 0) return alert("Indica uma carga válida.");

  const a = read("ft-exercises");

  a.push({
    name,
    sets,
    reps,
    load,
    date: todayKey()
  });

  write("ft-exercises", a);

  $("exercise").value = "";
  $("load").value = "";

  renderExercises();
};

// GUARDAR REFEIÇÃO
$("addMeal").onclick = () => {
  const name = $("mealName").value.trim();
  const cal = Number($("calories").value) || 0;
  const pro = Number($("protein").value) || 0;

  if (!name) return alert("Escreve o nome da refeição.");
  if (cal < 0 || pro < 0) return alert("Indica valores válidos.");

  const a = read("ft-meals");

  a.push({ name, cal, pro });

  write("ft-meals", a);

  $("mealName").value = "";
  $("calories").value = "";
  $("protein").value = "";

  renderMeals();
};

// GUARDAR PESO
$("saveWeight").onclick = () => {
  const value = Number($("weight").value);

  if (!Number.isFinite(value) || value <= 0) {
    return alert("Indica um peso válido.");
  }

  const a = read("ft-weights");

  a.push({
    value,
    date: new Date().toLocaleDateString("pt-PT")
  });

  write("ft-weights", a);

  $("weight").value = "";
  renderWeights();
};

// SERVICE WORKER
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

// INICIALIZAÇÃO
renderLibrary();
renderExercises();
renderMeals();
renderWeights();
show("inicio");
