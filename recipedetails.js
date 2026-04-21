let container = document.getElementById("recipeDetails")

// get id from URL
let params = new URLSearchParams(window.location.search)
let recipeId = params.get("id")

fetch("recipes.json")
.then(res=>res.json())
.then(data=>{

let recipe = data.find(r => r.id == recipeId)

container.innerHTML=`
<h2>${recipe.name}</h2>

<img src="${recipe.image}" width="300">

<h3>Ingredients</h3>
<ul>
${recipe.ingredients.map(i=>`<li>${i}</li>`).join("")}
</ul>

<h3>Steps</h3>
<ol>
${recipe.steps.map(s=>`<li>${s}</li>`).join("")}
</ol>

<button onclick="goBack()">⬅ Back</button>
`

})

function goBack(){

window.location.href="index.html"

}