const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove",(e) => { 
cursor.style.left = e.clientX -10 + "px";
cursor.style.top = e.clientY -10 +"px";
});