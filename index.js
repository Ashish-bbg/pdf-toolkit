const fs = require("fs");
const path = require("path");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");

// const inputFolder = "./input";
const inputFolder = "C:/Users/ashish.ba.singh/Music/founddoc";
const outputFolder = "./output";

// create output folder if not exist
if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder);
}

// reading all input files
//  it return files array
const files = fs.readdirSync(inputFolder);
let pgCnt = 0;
// console.log(files);
// console.log(files[0]);

// calling each file one by one
// checking if all file is pdf
// joining the folder and file
// editing each file

async function processFiles() {
  console.time("Pdf Processing time");

  // to merge pdf we need to create one pdf
  //   const mergePdf = await PDFDocument.create();
  //   const font = await mergePdf.embedFont(StandardFonts.Helvetica);

  for (let file = 0; file < files.length; file++) {
    if (files[file].endsWith(".pdf")) {
      //   console.log(`Starting file processing ${files[file]}`);
      const filePath = path.join(inputFolder, files[file]);
      //   await addHeaderToPDF(mergePdf, filePath, files[file], font);
      await addHeaderToPDF(filePath, files[file]);
      //   console.log(`Processed: ${file}`);
    }
  }

  //   const pdfBytes = await mergePdf.save();
  //   fs.writeFileSync(path.join(outputFolder, `${pdfName}.pdf`), pdfBytes);
  //   file saving for merge pdf
  //   fs.writeFileSync(path.join(outputFolder, "merged.pdf"), pdfBytes);
  console.log("All file merged successfully");

  console.log("Total pages: ", pgCnt);
  console.timeEnd("Pdf Processing time");
}
// each file header
async function addHeaderToPDF(filePath, fileName) {
  const pdfName = toCamelCase(fileName);
  const existingPdfBytes = fs.readFileSync(filePath);
  //   console.log(existingPdfBytes);
  const pdfDoc = await PDFDocument.load(existingPdfBytes);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const pages = pdfDoc.getPages();
  //  for merge copy each pages

  // to get page count
  const pageCount = pdfDoc.getPageCount();
  pgCnt += pageCount;
  console.log(`${fileName} -> ${pageCount} pages`);
  //   const pages = await mergePdf.copyPages(pdfDoc, pdfDoc.getPageIndices());

  pages.forEach((page) => {
    const { height } = page.getSize();

    // here in place of pdfName you can write anything which you want to have on pdf header i have included so as file name
    page.drawText(pdfName, {
      x: 50,
      y: height - 40,
      size: 12,
      font: font,
      color: rgb(0, 0, 0),
    });
    // merge code adding pages to previous pdf
    // mergePdf.addPage(page);
  });

  const pdfBytes = await pdfDoc.save();
  //   const pdfBytes = await mergePdf.save();
  fs.writeFileSync(path.join(outputFolder, `${pdfName}.pdf`), pdfBytes);
  //   //   file saving for merge pdf
  //   fs.writeFileSync(path.join(outputFolder, "merged.pdf"), pdfBytes);
  //   console.log("All file merged successfully");
}

function toCamelCase(fileName) {
  return fileName
    .replace(".pdf", "")
    .toLowerCase()
    .split(/[_\s]+/)
    .map((word, index, arr) => {
      if (word === arr[index - 1]) return null;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .filter(Boolean)
    .join(" ");
}

processFiles();
