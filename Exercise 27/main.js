// This function returns a Promise that resolves after 2 seconds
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

fetchDataWithPromise()
    .then(message => console.log(message))
    .catch(error => console.error(error));
