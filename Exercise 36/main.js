const colorPicker = document.querySelector("#colorPicker");
const colorPreview = document.querySelector("#colorPreview");
const colorHistory = document.querySelector("#colorHistory");
const clearHistoryButton = document.querySelector("#clearHistoryButton");

// Show the color in the preview box while the user is choosing
colorPicker.addEventListener("input", () => {
    colorPreview.style.backgroundColor = colorPicker.value;
});

// Save the color once, when the user finishes choosing
colorPicker.addEventListener("change", () => {
    addColorToHistory(colorPicker.value);
});

function addColorToHistory(color) {
    const li = document.createElement("li");
    li.textContent = color;
    li.style.color = color;
    colorHistory.appendChild(li);
}

// Clear the history list
clearHistoryButton.addEventListener("click", () => {
    colorHistory.innerHTML = "";
});
