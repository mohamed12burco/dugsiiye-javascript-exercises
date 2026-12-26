// 1. Blocking: nothing else can run for 2 seconds
function delayBlocking() {
    const start = Date.now();
    while (Date.now() - start < 2000) {
        // waiting...
    }
    return "Blocking delay completed!";
}

console.log("Start blocking delay...");
console.log(delayBlocking());
console.log("This message waited for the blocking delay.");

// 2. Non-blocking: other code runs while we wait
function delayNonBlocking(callback) {
    setTimeout(() => {
        callback("Non-blocking delay completed!");
    }, 2000);
}

console.log("Start non-blocking delay...");
delayNonBlocking(message => console.log(message));
console.log("This message shows up immediately.");
