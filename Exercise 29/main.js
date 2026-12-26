// Note: open this page with Live Server, because fetch needs a server

// Wait for some time before continuing
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Returns a Promise with the JSON data after a delay
async function fetchJSONData() {
    console.log("Start fetching JSON data...");
    await delay(2000);

    const response = await fetch("data.json");
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json(); // JSON to JavaScript object
}

fetchJSONData()
    .then(data => console.log("Fetched JSON data:", data))
    .catch(error => console.error("Error:", error));

console.log("This message runs immediately and is not blocked.");
