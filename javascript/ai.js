
const aiForm = document.getElementById("aiForm");
const topicInput = document.getElementById("topic");
const levelInput = document.getElementById("level");
const btnSuggest = document.getElementById("btnSuggest");
const aiResult = document.getElementById("aiResult");


function formatAIResponse(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/^### (.*)$/gm, "<h3>$1</h3>")
        .replace(/^---$/gm, "<hr>")
        .replace(/^\d+\.\s(.*)$/gm, "<p class='ai-step'>$1</p>")
        .replace(/^- (.*)$/gm, "<p class='ai-list'>• $1</p>")
        .replace(/\n/g, "<br>");
}
aiForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const topic = topicInput.value.trim();
    const level = levelInput.value;

    if (topic === "") {
        aiResult.textContent = "Моля, въведете тема!";
        return;
    }

    btnSuggest.disabled = true;
    btnSuggest.textContent = "Генериране...";
    aiResult.textContent = "AI подготвя вашите препоръки...";

    try {
        const response = await fetch("https://project-inforce.onrender.com/api/coach", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                topic: topic,
                level: level
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Възникна грешка!");
        }

        aiResult.innerHTML = formatAIResponse(data.answer);

    } catch (error) {
        console.error("AI error:", error);

        aiResult.textContent =
            "Не успяхме да генерираме препоръки. Проверете дали сървърът работи.";
    } finally {
        btnSuggest.disabled = false;
        btnSuggest.textContent = "Предложи цели";
    }
});
