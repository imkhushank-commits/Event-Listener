var main = document.querySelector("main");
var img = document.querySelector('img');
var p = document.querySelector("p");
var react = document.querySelector("#react");

img.addEventListener('mouseenter',()=>{
    react.innerHTML = 'Meri Duniya Se Door Hoja';
    main.style.backgroundColor = "red";   
    react.style.color = "black"; 
})


img.addEventListener('mouseleave',()=>{
    react.innerHTML = "Acha Hua TU Samghe Gya !!";
    main.style.backgroundColor ="black";
    react.style.color = "green"; 
})

