const list = document.querySelector("#list");

// Add a new item at the end of the list
function addItem() {
    const newItem = document.createElement("li");
    newItem.textContent = `Item ${list.children.length + 1}`;
    list.appendChild(newItem);
}

// Remove the last item, if there is one
function removeItem() {
    if (list.lastElementChild) {
        list.removeChild(list.lastElementChild);
    }
}
