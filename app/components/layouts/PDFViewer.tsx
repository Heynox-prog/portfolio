{ /* currently not functional */ }
"use client";

import { useState } from "react";

import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function PDFViewer() {
  const [numPages, setNumPages] = useState<number | null>(null);

  return (
    <Document
      file="/files/cv/cv_piotr_kowalewski_pdf.pdf"
      onLoadSuccess={({ numPages }) => setNumPages(numPages)}
    >
      {numPages &&
        Array.from(new Array(numPages), (_, i) => (
          <Page
            key={i}
            pageNumber={i + 1}
          />
        ))}
    </Document>
  );
}