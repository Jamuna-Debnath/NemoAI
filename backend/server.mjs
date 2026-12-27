import { writeFile } from 'node:fs/promises';
import express from 'express';
import multer from 'multer';
import cors from 'cors';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createCanvas } from '@napi-rs/canvas';
import { createWorker } from 'tesseract.js';

const app = express();
const PORT = 3000;

app.use(cors());

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        cb(null, file.mimetype === 'application/pdf');
    },
});

const worker = await createWorker('eng');

app.post('/extract-statement', upload.single('statement'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: 'Please upload a PDF bank statement.',
            });
        }

        const pdf = await pdfjsLib.getDocument({
            data: new Uint8Array(req.file.buffer),
        }).promise;

        let extractedText = '';

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
            const page = await pdf.getPage(pageNumber);
            const viewport = page.getViewport({ scale: 3 });

            const canvas = createCanvas(
                Math.ceil(viewport.width),
                Math.ceil(viewport.height)
            );

            const context = canvas.getContext('2d');

            await page.render({
                canvasContext: context,
                viewport,
            }).promise;

            const imageBuffer = await canvas.encode('png');
            await writeFile('debug-page.png', imageBuffer);
            console.log('PDF page dimensions:', viewport.width, viewport.height);
            console.log('Image buffer size:', imageBuffer.length, 'bytes');
            const result = await worker.recognize(imageBuffer);
            console.log(`Page ${pageNumber}: ${result.data.text.length} characters detected`);
            console.log('OCR OUTPUT:', result.data.text);

            extractedText += result.data.text + '\n';
        }


        res.json({
            success: true,
            pages: pdf.numPages,
            extractedText,
        });
    } catch (error) {
        console.error('PDF extraction error:', error);
        res.status(500).json({
            message: 'Unable to extract text from the PDF.',
        });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nemo OCR server running on port ${PORT}`);
});
