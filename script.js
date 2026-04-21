let recipesContainer = document.getElementById("recipes")
let favList = document.getElementById("favList")
let searchInput = document.getElementById("searchInput")
let searchBtn = document.getElementById("searchBtn")

let favs = JSON.parse(localStorage.getItem("favs")) || []
let allRecipes = []

fetch("recipes.json")
.then(res => res.json())
.then(data => {

allRecipes = data

showRecipes(data)
renderFavs()

})

function showRecipes(data){

recipesContainer.innerHTML=""

data.forEach(recipe => {

let card = document.createElement("div")
card.className="card"

card.innerHTML=`
<img src="${recipe.image}" class="recipeImg">
<h3>${recipe.name}</h3>
<button class="favBtn">⭐ Add to Fav</button>
`

// open next page
card.querySelector(".recipeImg").onclick=()=>{

window.location.href = `recipe.html?id=${recipe.id}`

}

// add favorite
card.querySelector(".favBtn").onclick=()=>{

addFav(recipe)

}

recipesContainer.appendChild(card)

})

}

function addFav(recipe){

if(!favs.find(f=>f.id===recipe.id)){

favs.push(recipe)

localStorage.setItem("favs",JSON.stringify(favs))

renderFavs()

}

}

function renderFavs(){

favList.innerHTML=""

favs.forEach((fav,index)=>{

let div=document.createElement("div")

div.innerHTML=`
${fav.name}
<button onclick="removeFav(${index})">❌</button>
`

favList.appendChild(div)

})

}

function removeFav(index){

favs.splice(index,1)

localStorage.setItem("favs",JSON.stringify(favs))

renderFavs()

}

function randomRecipe(){

let randomIndex = Math.floor(Math.random() * allRecipes.length)

let random = allRecipes[randomIndex]

showRecipes([random])

}

function sortAZ(){

let sorted = [...allRecipes].sort((a,b)=>
a.name.localeCompare(b.name)
)

showRecipes(sorted)

}

function sortZA(){

let sorted = [...allRecipes].sort((a,b)=>
b.name.localeCompare(a.name)
)

showRecipes(sorted)

}

function resetRecipes(){

showRecipes(allRecipes)

}

function showFavorites(){

showRecipes(favs)

}

/* SEARCH FUNCTION */

searchBtn.onclick = function(){

let keyword = searchInput.value.toLowerCase()

let filtered = allRecipes.filter(recipe =>
recipe.name.toLowerCase().includes(keyword)
)

showRecipes(filtered)

}


/* SEARCH WITH ENTER */

searchInput.addEventListener("keyup", function(event){

if(event.key === "Enter"){
searchBtn.click()
}

})

// veg function

function showVeg(){

let vegRecipes = allRecipes.filter(recipe =>
recipe.type === "veg"
)

showRecipes(vegRecipes)

}

// non veg function
function showNonVeg(){

let nonVegRecipes = allRecipes.filter(recipe =>
recipe.type === "nonveg"
)

showRecipes(nonVegRecipes)

}



// dark-light theme 
function toggleTheme(){

document.body.classList.toggle("light")

localStorage.setItem("theme",
document.body.classList.contains("light") ? "light" : "dark")

}

if(localStorage.getItem("theme") === "light"){
document.body.classList.add("light")
}

// categrory drop down 
let categorySelect = document.getElementById("categorySelect")

categorySelect.addEventListener("change", function(){

let category = categorySelect.value

if(category === "all"){

showRecipes(allRecipes)

}

else{

let filtered = allRecipes.filter(recipe =>
recipe.category === category
)

showRecipes(filtered)

}

})

