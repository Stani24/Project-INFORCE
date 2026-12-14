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
    const addedGoals = localStorage.getItem("Goals");
    if (addedGoals) {
        const parsed = JSON.parse(addedGoals);
        if (parsed.length > 0) {
            goals = parsed;
        } else {
            goals = goalsBefore;
            SaveToStorage();
        }
    } else {
        goals = goalsBefore;
        SaveToStorage();
    }
    GoalsShow()
});
btnAdd.onclick = function() {
Add()
}

let goals = [];

let goalsBefore = [{text: "Да науча SQL", completed: false},
    {text: "Да правя по-хубави дизайни на уебстраници", completed: false},
    {text: "Да създам добре функциониращ сайт", completed: false}
];

let currentFilter = 'all';

function Add(){
    let text = textBox.value.trim();

    if (text === "") {
        alert("Моля, въведете цел!");
        return;
    }
    let isDuplicate = goals.some(g => g.text.trim().toLowerCase() == text.toLowerCase());
    if (isDuplicate) {
        alert("Тази цел вече съществува в списъка!");
        return;
    }
    goals.push({text: text,completed: false});
    textBox.value = "";
    SaveToStorage();
    GoalsShow();
}
function GoalsShow(){
    goalsList.innerHTML = "";

    let filteredGoals = goals.filter(g => {
        if (currentFilter === 'active') return !g.completed;     
        if (currentFilter === 'done') return g.completed; 
        return true;
    });
    filteredGoals.forEach((goal) => {

        let originalIndex = goals.indexOf(goal);

        const plan = document.createElement("li");
        plan.style.listStyle = "none";
        goalsList.append(plan);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = goal.completed;
        checkbox.onclick = () => toggleGoal(originalIndex);

        const textSpan = document.createElement("span");
        textSpan.textContent = goal.text;
        if (goal.completed) {
            textSpan.style.textDecoration = "line-through";
            textSpan.style.color = "gray";
        }
        const btnDelete = document.createElement("button")
        btnDelete.textContent = "Изтрий"
        btnDelete.style.backgroundColor = "#bf9d7a";
        btnDelete.style.border = "none";
        btnDelete.style.borderRadius = "20px";
        btnDelete.onclick = function(){
            let isConfirmed = confirm("Сигурни ли сте, че искате да изтриете тази цел?");
            if (isConfirmed) {
                goals.splice(originalIndex, 1);
                SaveToStorage();
                GoalsShow();
            }
            
        }
        
        plan.appendChild(checkbox);
        plan.appendChild(textSpan);
        plan.appendChild(btnDelete);
        goalsList.append(plan);
    });
    UpdateBar()
}
function toggleGoal(index) {
    goals[index].completed = !goals[index].completed;
    SaveToStorage();
    GoalsShow();
}
btnAll.onclick = function (){
    SetFilter('all')
}
btnActive.onclick = function(){
    SetFilter('active')
}
btnDone.onclick = function(){
    SetFilter('done')
}
function SaveToStorage() {
    localStorage.setItem("Goals", JSON.stringify(goals));
}
function SetFilter(filter){
    currentFilter = filter;
    GoalsShow()
}
function UpdateBar(){
    const total = goals.length;
    const completed = goals.filter(goal => goal.completed == true).length;
    let percent = 0;
    if (total == 0) {
        percent = 0;
    }
    else{
        percent = Math.round(completed / total * 100);
    }
    if (completed/total == 1) {
        progressBar.style.width = `${97.5}%`;
    }
    else{
        progressBar.style.width = `${percent}%`;
    }
    infoBar.textContent = `Общо цели: ${total} | Завършени: ${completed} | Процент: ${percent}%`;
}