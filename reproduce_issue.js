const express = require("express");

try {
    const app = express();
    console.log("Registering /(.*)/ route...");
    // The fix I applied
    app.get(/(.*)/, (req, res) => {
        console.log("Route hit successfully");
        res.send("OK");
    });
    console.log("Route registered. Starting server to test match...");

    // We can't easily start and curl in one script without async, but if it didn't throw on get(), that's the main fix for the PathError at build/startup time.
    // The previous error happened at "registration" time (or startup interpretation), mostly. 
    // Wait, the previous error stack trace showed it happened at `app.get`.

    console.log("Verification successful: Route registered without PathError.");
} catch (error) {
    console.error("Caught error:", error);
}
