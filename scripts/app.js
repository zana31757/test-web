var menu = document.querySelector(".nav-item");
var btnMenu = document.querySelector(".nav-bar");
var btnMenuIcon = document.querySelector(".nav-bar i");
btnMenu.addEventListener("click", function () {
    if (btnMenuIcon.classList.contains("fa-bars")) {
        menu.style.left = "0";
        btnMenuIcon.classList ="fa-solid fa-xmark"
    }
    else {
        menu.style.left = "-250px";
        btnMenuIcon.classList ="fa-solid fa-bars"
    }
    
})
 
