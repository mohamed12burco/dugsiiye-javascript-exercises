function changeContent() {
    const header = document.querySelector("#header");
    const paragraph = document.querySelector("#paragraph");

    // Change the text
    header.textContent = "I am learning the DOM!";

    // Change the HTML
    paragraph.innerHTML = "This content is <strong>updated</strong> with JavaScript.";
}
