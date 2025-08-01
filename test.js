const { PDFDocument, StandardFonts, componentsToColor } = require("pdf-lib");
const { writeFileSync } = require("fs");

function createPDF() {
  console.log("PDF generado");
}

module.exports = createPDF;
