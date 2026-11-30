const express = require("express");
const path = require("path");
const app = express();
// Cache public assets in the browser for seven days.
app.use(express.static(path.join(__dirname, "public"), { maxAge: "7d", etag: true }));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Optimized site running on port " + PORT));
