// MOVIE INDIA — movie discovery powered by TMDB.
const API_KEY = "PASTE_YOUR_TMDB_API_KEY_HERE";
const API = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";
const statusEl = document.querySelector("#status");
const updatedEl = document.querySelector("#updatedAt");
const searchInput = document.querySelector("#searchInput");
const dialog = document.querySelector("#movieDialog");

function showStatus(message){ statusEl.textContent = message; }
function movieCard(movie){
  const card = document.createElement("article");
  card.className = "movie-card";
  const poster = movie.poster_path ? IMG + movie.poster_path : "";
  const title = movie.title || movie.name || "Untitled";
  const year = (movie.release_date || "").slice(0,4) || "Release date unavailable";
  card.innerHTML = `<div class="poster">${poster ? `<img loading="lazy" src="${poster}" alt="">` : ""}<span class="rating">★ ${Number(movie.vote_average || 0).toFixed(1)}</span></div><h3></h3><p></p>`;
  card.querySelector("h3").textContent = title;
  card.querySelector("p").textContent = year;
  card.addEventListener("click",()=>openMovie(movie));
  return card;
}
function render(id, movies){
  const grid = document.getElementById(id);
  grid.replaceChildren();
  if(!movies?.length){grid.innerHTML='<p class="empty">No movies found.</p>';return;}
  movies.forEach(m=>grid.appendChild(movieCard(m)));
}
async function api(path){
  const response = await fetch(`${API}${path}${path.includes("?")?"&":"?"}api_key=${encodeURIComponent(API_KEY)}&language=en-US`);
  if(!response.ok) throw new Error(`TMDB request failed (${response.status})`);
  return response.json();
}
async function loadCollections(){
  if(API_KEY.includes("PASTE_YOUR")){
    showStatus("Setup needed: add your free TMDB API key in app.js to load live movie data.");
    ["trendingGrid","popularGrid","upcomingGrid"].forEach(id=>render(id,[]));
    document.querySelectorAll(".empty").forEach(el=>el.textContent="Add your TMDB API key in app.js to show automatically updated movies.");
    return;
  }
  showStatus("Updating movie collections…");
  try{
    const [trending,popular,upcoming]=await Promise.all([
      api("/trending/movie/week"),
      api("/movie/popular"),
      api("/movie/upcoming")
    ]);
    render("trendingGrid",trending.results);
    render("popularGrid",popular.results);
    render("upcomingGrid",upcoming.results);
    showStatus("Movie collections loaded.");
    updatedEl.textContent="Last updated: "+new Date().toLocaleString();
  }catch(error){showStatus("Could not load movies. Check your internet connection and API key.");console.error(error);}
}
async function searchMovies(query){
  const section=document.querySelector("#searchSection");
  if(!query.trim()){section.classList.add("hidden");return;}
  section.classList.remove("hidden");
  document.querySelector("#searchGrid").innerHTML='<p class="empty">Searching…</p>';
  if(API_KEY.includes("PASTE_YOUR")){document.querySelector("#searchGrid").innerHTML='<p class="empty">Add your TMDB API key in app.js to enable search.</p>';return;}
  try{const data=await api("/search/movie?query="+encodeURIComponent(query));render("searchGrid",data.results);section.scrollIntoView({behavior:"smooth",block:"start"});}
  catch(e){document.querySelector("#searchGrid").innerHTML='<p class="empty">Search is temporarily unavailable.</p>';}
}
let searchTimer;
searchInput.addEventListener("input",()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>searchMovies(searchInput.value),450);});
function openMovie(movie){
  const title=movie.title||"Movie";
  const poster=movie.poster_path?IMG+movie.poster_path:"";
  const date=movie.release_date||"Release date not announced";
  const content=document.querySelector("#dialogContent");
  content.innerHTML=`<div class="dialog-inner">${poster?`<img src="${poster}" alt="">`:""}<div><p class="eyebrow">MOVIE DETAILS</p><h2></h2><p class="dialog-meta"></p><p class="overview"></p><p>Movie information supplied by TMDB.</p></div></div>`;
  content.querySelector("h2").textContent=title;
  content.querySelector(".dialog-meta").textContent=`${date} · ★ ${Number(movie.vote_average||0).toFixed(1)}/10`;
  content.querySelector(".overview").textContent=movie.overview||"No description available yet.";
  dialog.showModal();
}
document.querySelector("#closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
document.querySelector("#refreshBtn").addEventListener("click",loadCollections);
loadCollections();
// Refresh data every 6 hours while the page is open.
setInterval(loadCollections,6*60*60*1000);
