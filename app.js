const express = require("express");
const morgan = require("morgan");
const conectar = require("./database/db");
const path = require("path");
const createPDF = require("./test");
const alumnoRoute = require("./routes/alumnosRoute");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");
const { writeFileSync } = require("fs");

const app = express();
const port = 4000;

// Configuraciones de la aplicación
app.set("view engine", "ejs");

// Middleware de la aplicación
app.use("public", express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(morgan("dev"));

app.use(alumnoRoute);

// Ejecución del servidor web
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
