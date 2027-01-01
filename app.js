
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

function todayKey() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

$("today").textContent = new Intl.DateTimeFormat("pt-PT", {
  weekday: "long",
  day: "numeric",
  month: "long"
}).format(new Date());

function show(page) {
  document.querySelectorAll("main").forEach(el => {
    el.classList.add("hidden");
  });

  if (page === "inicio") {
    document.querySelector("body > main").classList.remove("hidden");
  } else {
    const target = document.getElementById(page);

    if (target) {
      target.classList.remove("hidden");
    }
  }

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Navegação inferior
document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    show(button.dataset.page);
  });
});

// Atalhos da página inicial
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    show(button.dataset.go);
  });
});

// Contagem dos dias de treino desta semana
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

// Exercícios
function renderExercises() {
  const a = read("ft-exercises");

  $("exerciseCount").textContent = a.length + " registos";

  $("exerciseList").innerHTML = a.length
    ? a.slice().reverse().map(x => `
      <div class="record">
        <div>
          <b>${escapeHtml(x.name)}</b>
          <small>${x.sets} séries × ${x.reps} repetições</small>
        </div>
        <strong>${x.load} kg</strong>
      </div>
    `).join("")
    : '<div class="empty">Ainda não tens exercícios registados.</div>';

  $("workoutValue").textContent = countWeeklyWorkouts(a);
}

// Alimentação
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

// Peso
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

// Segurança para texto introduzido pelo utilizador
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

// Guardar exercício
$("addExercise").onclick = () => {
  const name = $("exercise").value.trim();
  const sets = Number($("sets").value);
  const reps = Number($("reps").value);
  const load = Number($("load").value) || 0;

  if (!name) return alert("Escreve o nome do exercício.");
  if (!Number.isInteger(sets) || sets < 1) return alert("Indica um número válido de séries.");
  if (!Number.isInteger(reps) || reps < 1) return alert("Indica um número válido de repetições.");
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

// Guardar refeição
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

// Guardar peso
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

// Atualização da aplicação
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

// Carregar dados
renderExercises();
renderMeals();
renderWeights();
show("inicio");

