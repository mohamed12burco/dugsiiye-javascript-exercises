function changeImage() {
    const image = document.querySelector("#image");

    // Ask the user for the new values
    const url = prompt("Please enter your image URL:");
    const borderColor = prompt("Please enter your border color:");
    const width = prompt("Please enter the width (in pixels):");
    const height = prompt("Please enter the height (in pixels):");
    const borderRadius = prompt("Please enter the border radius (in pixels):");

    // Keep the old image if the URL is empty
    if (url) {
        image.setAttribute("src", url);
    }

    image.style.border = `2px solid ${borderColor}`;
    image.style.width = `${width}px`;
    image.style.height = `${height}px`;
    image.style.borderRadius = `${borderRadius}px`;
}
