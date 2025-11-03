    // <div class="container">
    //     <div class="img">

    //     </div>
    //     <div class="btn">
    //         <div class="like"></div>
    //         <div class="dislike"></div>
    //     </div>
    // </div>
let like = document.querySelector(".like");
let imgContainer = document.querySelector(".imgContainer"); // this is the HTML div
let dislike = document.querySelector(".dislike")

let liked = document.querySelector(".liked");

let disliked = document.querySelector(".disliked")
let id = 1;
let x =1;
let y =1;
 liked.innerText = `liked : 0`
 disliked.innerText = `disliked : 0`



showpokimon(id)
like.addEventListener("click",function(){

    liked.innerText = `liked : ${x}`
    x++;
    id++;
    showpokimon(id)
    
    
    
})
dislike.addEventListener("click",function(){

    disliked.innerText = `disliked : ${y}`
    y++;
    id++;
    showpokimon(id)
    
    
    
})


function showpokimon(id){

  fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(response => response.json())
    .then(data => {
console.log(data)
console.log(Object.keys(data.sprites))
//data.sprites.other["official-artwork"].front_default

        console.log(data.id )
      const imgUrl = data.sprites.other["official-artwork"].front_default; 
      console.log(data.sprites.other["official-artwork"].front_default);
console.log(data.name)
   
     
imgContainer.innerHTML = "";
     
      const image = document.createElement("img");
      image.src = imgUrl;
      image.alt = data.name;
 image.classList.add("postyle")

      imgContainer.appendChild(image);
        })    .catch(error => console.error("Error:", error));
}

