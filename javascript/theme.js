const btn = document.getElementById("btnTheme");
const intro = document.getElementById("intro");
const interesi = document.getElementById("interesi");
const Uchastie = document.getElementById("Uchastie");
let textBox = document.getElementById("txt");
const btnAdd = document.getElementById("btnAdd");
let planove = document.getElementsByClassName("Planove");
const btnFilter = document.getElementsByClassName("filter-btn");
const btnActive = document.getElementById("btnActive");
const btnDone = document.getElementById("btnDone");
const btnAll = document.getElementById("btnAll");
const progressBar = document.getElementById("bar");
const progress = document.getElementById("progress");
const infoBar = document.getElementById("infoBar");
document.addEventListener("DOMContentLoaded",() => {
    let savedT = localStorage.getItem("Theme");
if (savedT === "Light") {
        
        LightMode();
    } else {
        
        DarkMode();
    }
});

btn.onclick = function() {
SwitchTheme()
}
let isLight = false;
function SwitchTheme() {
    if (!isLight) {
        LightMode();
        localStorage.setItem("Theme", "Light");
    }
    else{
        DarkMode();
        localStorage.setItem("Theme", "Dark");
    }
}

function LightMode(){
    document.body.classList.remove("darkmode");
    btn.textContent = "Тъмно";
    isLight = true;
}

function DarkMode()
{
    document.body.classList.add("darkmode");
    btn.textContent = "Светло";
    isLight = false;
}
