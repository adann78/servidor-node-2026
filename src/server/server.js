const express = require("express");
const path = require("path");

const startServer = (options) => {
    const { port, publicPath = "public" } = options;
    const app = express();
    //Middleware, 'use' se encarga de aplicar middleware a la aplicación
    app.use(express.static(path.join(publicPath))); //contentido estático
    app.get(/(.*)/, (req, res) => {
        const indexPath = path.join(__dirname, `../../${publicPath}/index.html`);
        res.sendFile(indexPath);
    })
    app.listen(port, () => console.log(`Server running on port ${port}`));
}

module.exports = {
    startServer,
}