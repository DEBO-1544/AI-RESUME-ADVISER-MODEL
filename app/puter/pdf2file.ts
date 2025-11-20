
 // ========================
// WORKING FOR pdfjs-dist v4.x
// ========================

// Import top-level PDF.js (DO NOT deep import pdf.mjs manually)
import * as pdfjsLib from "pdfjs-dist";

// Import worker from build folder
import pdfWorker from "pdfjs-dist/build/pdf.worker.mjs?url";

export interface PdfConversionResult {
  imageUrl: string;
  file: File | null;
  error?: string;
}

// Ensure worker is configured ONCE
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export async function convertPdfToImage(
  file: File
): Promise<PdfConversionResult> {
  try {
    // Read PDF as ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();

    // Load PDF
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    // Load first page
    const page = await pdf.getPage(1);

    // Render at 4x scale
    const viewport = page.getViewport({ scale: 3 });

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    if (!context) {
      return {
        imageUrl: "",
        file: null,
        error: "Canvas context not available",
      };
    }

    // Render PDF page onto canvas
    await page.render({ canvasContext: context, viewport }).promise;

    // Convert canvas to PNG Blob
    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const originalName = file.name.replace(/\.pdf$/i, "");
            const imageFile = new File([blob], `${originalName}.png`, {
              type: "image/png",
            });

            resolve({
              imageUrl: URL.createObjectURL(blob),
              file: imageFile,
            });
          } else {
            resolve({
              imageUrl: "",
              file: null,
              error: "Failed to generate PNG image",
            });
          }
        },
        "image/png",
        1.0
      );
    });
  } catch (err) {
    console.error("PDF conversion error:", err);
    return {
      imageUrl: "",
      file: null,
      error: `Failed to convert PDF: ${err}`,
    };
  }
}
