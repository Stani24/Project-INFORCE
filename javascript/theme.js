const btn = document.getElementById("btnTheme");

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
