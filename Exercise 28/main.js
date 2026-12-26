function fetchDataWithPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true; // Change to false to test the error
            if (success) {
                resolve("Data fetched successfully!");
            } else {
                reject("Failed to fetch data.");
            }
        }, 2000);
    });
}

// Same as Exercise 27, but with async/await
async function fetchDataAsync() {
    try {
        const message = await fetchDataWithPromise();
        console.log(message); // Runs only after the data is fetched
    } catch (error) {
        console.error(error);
    }
}

fetchDataAsync();
