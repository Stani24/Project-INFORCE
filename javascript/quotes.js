const txtQuote = document.getElementById("txtQuote");
const btnRefresh = document.getElementById("btnRefresh");
const url = "https://project-inforce.onrender.com/api/quote";

async function fetchQuote() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Could not fetch resource!");
        }
        const data = await response.json();
        txtQuote.textContent = `${data.quote} - ${data.author}`;
    } catch (error) {
        txtQuote.textContent = "Could not fetch resource!";
    }
}

btnRefresh.onclick = function(){
    fetchQuote();
}
