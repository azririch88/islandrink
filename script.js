let drinks = [];
let activeFilter = "all";
let activeDrink = null;
let serveStyle = "iced";
const grid = document.querySelector("#menuGrid");
const search = document.querySelector("#search");
const modal = document.querySelector("#modal");

async function loadDrinks(){
  try {
    const response = await fetch("drinks.json");
    if(!response.ok) throw new Error("Could not load menu data");
    drinks = await response.json();
    renderMenu();
  } catch(error) {
    grid.innerHTML = '<p class="load-error">The menu could not load. Please check that drinks.json is uploaded beside index.html.</p>';
  }
}
function renderMenu(){
  const term = search.value.trim().toLowerCase();
  const shown = drinks.filter(d => (activeFilter==="all" || d.category===activeFilter) &&
    (d.name.toLowerCase().includes(term) || d.desc.toLowerCase().includes(term) || d.ingredients.join(" ").toLowerCase().includes(term)));
  grid.innerHTML = shown.map(d => `<article class="drink-card" tabindex="0" role="button" aria-label="View ${d.name} recipe" data-name="${d.name.replaceAll('"','&quot;')}">
    <div class="drink-art ${d.category} theme-${d.theme}"><small>${d.category==="coffee"?"COFFEE":d.category==="mocktail"?"MOCKTAIL":"FRUIT BLEND"}</small><span class="emoji">${d.emoji}</span></div>
    <div class="drink-meta"><h3>${d.name}</h3><p>${d.desc}</p><div class="card-bottom"><span>VIEW RECIPE ↗</span><b>+</b></div></div></article>`).join("");
  document.querySelector("#results").textContent = `Showing ${shown.length} of ${drinks.length} drinks`;
  grid.querySelectorAll(".drink-card").forEach(card=>{
    const open=()=>showRecipe(drinks.find(d=>d.name===card.dataset.name));
    card.addEventListener("click",open);
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  });
}
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));
  tab.classList.add("active");activeFilter=tab.dataset.filter;renderMenu();
}));
search.addEventListener("input",renderMenu);
function showRecipe(drink){
  activeDrink=drink;serveStyle="iced";
  document.querySelector("#modalEmoji").textContent=drink.emoji;
  document.querySelector("#modalCategory").textContent=drink.category==="coffee"?"COFFEE BLEND":drink.category==="mocktail"?"ALCOHOL-FREE MOCKTAIL":"HEALTHY FRUIT BLEND";
  document.querySelector("#modalTitle").textContent=drink.name;
  document.querySelector("#modalDesc").textContent=drink.desc;
  document.querySelector("#servings").value=1;
  document.querySelectorAll(".serve").forEach(b=>b.classList.toggle("active",b.dataset.style==="iced"));
  updateIngredients();
  modal.hidden=false;document.body.style.overflow="hidden";document.querySelector("#close").focus();
}
function updateIngredients(){
  const count=Math.max(1,Math.min(50,Number(document.querySelector("#servings").value)||1));
  document.querySelector("#ingredients").innerHTML=activeDrink.ingredients.map(i=>`<li>${i}</li>`).join("");
  document.querySelector("#recipeTip").textContent=serveStyle==="iced"
    ?"Iced version: serve over ice. For a fruit drink, use chilled ingredients and add ice to taste."
    :"Blended version: add ingredients to a blender with ice and blend until smooth. Add a little extra liquid if needed.";
}
document.querySelector("#servings").addEventListener("input",updateIngredients);
document.querySelectorAll(".serve").forEach(b=>b.addEventListener("click",()=>{
  serveStyle=b.dataset.style;document.querySelectorAll(".serve").forEach(x=>x.classList.toggle("active",x===b));updateIngredients();
}));
function closeModal(){modal.hidden=true;document.body.style.overflow="";activeDrink=null;}
document.querySelector("#close").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal();});
document.querySelector("#year").textContent=new Date().getFullYear();
document.querySelector("#hamb").addEventListener("click",()=>document.querySelector("#nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("#nav").classList.remove("open")));
loadDrinks();
