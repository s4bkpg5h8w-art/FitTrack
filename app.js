const $=id=>document.getElementById(id);
const read=(key)=>JSON.parse(localStorage.getItem(key)||"[]");
const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));

$("today").textContent=new Intl.DateTimeFormat("pt-PT",{weekday:"long",day:"numeric",month:"long"}).format(new Date());

function show(page){
document.querySelectorAll("main").forEach(el=>el.classList.add("hidden"));

if(page==="inicio"){
document.querySelector("main:not(.page)")?.classList.remove("hidden");
}else{
$(page).classList.remove("hidden");
}

document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
}

document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>show(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));

function renderExercises(){
const a=read("ft-exercises");
$("exerciseCount").textContent=a.length+" registos";
$("exerciseList").innerHTML=a.length?a.slice().reverse().map(x=>`<div class="record"><div><b>${escapeHtml(x.name)}</b><small>${x.sets} séries × ${x.reps} repetições</small></div><strong>${x.load} kg</strong></div>`).join(""):'<div class="empty">Ainda não tens exercícios registados.</div>';
$("workoutValue").textContent=a.length;
}

function renderMeals(){
const a=read("ft-meals");
$("calorieTotal").textContent=a.reduce((s,x)=>s+x.cal,0);
$("proteinTotal").textContent=a.reduce((s,x)=>s+x.pro,0)+" g";
$("mealList").innerHTML=a.length?a.slice().reverse().map(x=>`<div class="record"><div><b>${escapeHtml(x.name)}</b><small>${x.cal} kcal · ${x.pro} g proteína</small></div></div>`).join(""):'<div class="empty">Ainda não adicionaste refeições.</div>';
}

function renderWeights(){
const a=read("ft-weights");
$("weightList").innerHTML=a.length?a.slice().reverse().map(x=>`<div class="record"><div><b>${x.date}</b></div><strong>${x.value} kg</strong></div>`).join(""):'<div class="empty">Ainda não existem registos.</div>';
if(a.length)$("weightValue").textContent=a[a.length-1].value+" kg";
}

function escapeHtml(s){
return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

$("addExercise").onclick=()=>{
let name=$("exercise").value.trim();
if(!name)return alert("Escreve o nome do exercício.");
let a=read("ft-exercises");
a.push({name,sets:+$("sets").value,reps:+$("reps").value,load:+$("load").value||0});
write("ft-exercises",a);
$("exercise").value="";
$("load").value="";
renderExercises();
};

$("addMeal").onclick=()=>{
let name=$("mealName").value.trim();
if(!name)return alert("Escreve o nome da refeição.");
let a=read("ft-meals");
a.push({name,cal:+$("calories").value||0,pro:+$("protein").value||0});
write("ft-meals",a);
$("mealName").value="";
$("calories").value="";
$("protein").value="";
renderMeals();
};

$("saveWeight").onclick=()=>{
let value=+$("weight").value;
if(!value)return alert("Indica um peso válido.");
let a=read("ft-weights");
a.push({value,date:new Date().toLocaleDateString("pt-PT")});
write("ft-weights",a);
$("weight").value="";
renderWeights();
};

if("serviceWorker"in navigator){
window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}

renderExercises();
renderMeals();
renderWeights();
show("inicio");
