let textarea = document.querySelector("textarea");
let mainbox2 = document.querySelector(".mainbox2");

// Function to update content
function updateContent() {

    let text = textarea.value;

    mainbox2.innerHTML = `
        <p><strong>Words count:</strong><span> ${countWords(text)}</span></p>
        <p><strong>Sentences count:</strong> <span>${countSentences(text)}</span></p>
        <p><strong>Characters without spaces:</strong> <span>${text.replace(/\s/g, "").length}</span></p>
        <p><strong>Characters with spaces:</strong><span> ${text.length}</span></p>
    `;
}

// Run when typing
textarea.addEventListener("input", updateContent);

// Run once when page loads
updateContent();

function countWords(text) {
    let trimmedText = text.trim();
    if (trimmedText === "") return 0;
    return trimmedText.split(/\s+/).length;
}

function countSentences(text) {
    let trimmedText = text.trim();
    if (trimmedText === "") return 0;

    // Count sentences ending with . ! or ?
    let sentences = trimmedText.split(/[.!?]+/).filter(s => s.trim() !== "");
    return sentences.length;
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        // Close others
        faqItems.forEach(i => {
            if (i !== item) {
                i.classList.remove("active");
            }
        });

        // Toggle current
        item.classList.toggle("active");
    });
});



setInterval(animateBorder, 500); // Changes every 0.5 seconds
window.onload = function () {
    const title = document.getElementById("animatedTitle");
    title.style.animationPlayState = "running";
};
document.getElementById("year").textContent = new Date().getFullYear();
