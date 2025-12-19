
function descargarWord() {
    // 1. Obtener el contenido HTML del div
    var contenido = document.getElementById("resultado_n8n").innerHTML;

    // 2. Definir una estructura HTML completa con estilos para Word
    // Word necesita estilos CSS inline o en el header para saber cómo pintar los h1, h2, etc.
    var htmlCompleto = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <style>
                        body { font-family: 'Calibri', 'Arial', sans-serif; font-size: 11pt; line-height: 1.5; }
                        
                        /* Mapeo de Títulos */
                        h1 { font-size: 24pt; color: #2E74B5; font-weight: bold; margin-bottom: 10px; }
                        h2 { font-size: 18pt; color: #2E74B5; font-weight: bold; margin-top: 20px; margin-bottom: 10px; }
                        h3 { font-size: 14pt; color: #1F4D78; font-weight: bold; margin-top: 15px; margin-bottom: 8px; }
                        
                        /* Párrafos y Listas */
                        p { margin-bottom: 10px; text-align: justify; }
                        ul { margin-bottom: 15px; }
                        li { margin-bottom: 5px; }
                        
                        /* Estilo para los botones/CTA que vienen en <p>[CTA]...</p> */
                        p strong { color: #d9534f; } /* Si hay negritas dentro de párrafos */
                        
                        /* Opcional: Estilo simple para el botón CTA si decides renderizarlo */
                        button { background-color: #4CAF50; color: white; padding: 10px; border: none; }
                    </style>
                </head>
                <body>
                    ${contenido}
                </body>
                </html>`;

    // 3. Convertir el HTML a un Blob (objeto binario) formato Word
    // La librería html-docx interpreta el string y crea el archivo .docx
    var convertido = htmlDocx.asBlob(htmlCompleto);

    // 4. Guardar el archivo usando FileSaver
    saveAs(convertido, 'Resultado_Agente.docx');
};
