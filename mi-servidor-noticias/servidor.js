const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const mime = require('mime-types');

const cache = {};

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    let pathname = url.pathname;

    if (req.method === 'GET') {
        // lista dinamica index
        if (pathname === '/') {
            fs.readFile('./public/noticias.txt', 'utf-8', (err, data) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    return res.end('Error al leer noticias');
                }

                const noticias = data.trim() ? data.trim().split('\n') : [];

                // html y css
                let html = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="/estilos.css">
    <title>Noticias</title>
</head>
<body>
    <header>
        <h1>Mi Servidor de Noticias</h1>
    </header>

    <div class="container">
        <h1>Listado de Noticias</h1>
        <a href="/formulario.html" class="btn-nueva">+ Nueva Noticia</a>
        <div id="lista-noticias">`;

                noticias.forEach((linea, index) => {
                    const [titulo] = linea.split('|');
                    html += `
                        <div class="noticia">
                            <a href="/noticia?id=${index}"><h2>${titulo}</h2></a>
                        </div>`;
                });

                html += `
        </div>
    </div>

    <footer>
        <p>Luca Emmanuel Gomez - Programación WEB II - TUDAI</p>
    </footer>
</body>
</html>`;

                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(html);
            });
            return;
        }

        // detalle noticia
        if (pathname === '/noticia') {
            const id = url.searchParams.get('id');
            fs.readFile('./public/noticias.txt', 'utf-8', (err, data) => {
                if (err) {
                    res.writeHead(500);
                    return res.end('Error al leer archivo');
                }

                const noticias = data.trim() ? data.trim().split('\n') : [];

                if (!noticias[id]) {
                    res.writeHead(404);
                    return res.end('Noticia no encontrada');
                }

                const [titulo, contenido] = noticias[id].split('|');

                let html = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <link rel="stylesheet" href="/estilos.css">
                    <title>${titulo}</title>
                </head>
                <body>
                    <div class="container">
                        <h1>${titulo}</h1>
                        <div class="noticia">
                            <p>${contenido}</p>
                        </div>
                        <br>
                        <a href="/">← Volver al listado</a>
                    </div>
                </body>
                </html>`;

                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(html);
            });
            return;
        }

        // archivos estaticos
        const filePath = path.join(__dirname, 'public', pathname);

        if (cache[filePath]) {
            res.writeHead(200, { 'Content-Type': mime.lookup(filePath) || 'application/octet-stream' });
            return res.end(cache[filePath]);
        }

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                return res.end('404 - Archivo no encontrado');
            }
            cache[filePath] = data;
            res.writeHead(200, { 'Content-Type': mime.lookup(filePath) || 'application/octet-stream' });
            res.end(data);
        });
    }

    else if (req.method === 'POST') {
        if (pathname === '/agregar') {
            let body = '';
            req.on('data', chunk => { body += chunk.toString(); });
            req.on('end', () => {
                const params = new URLSearchParams(body);
                const titulo = params.get('titulo');
                const contenido = params.get('contenido');
                const nuevaNoticia = `${titulo}|${contenido}\n`;

                fs.appendFile('./public/noticias.txt', nuevaNoticia, err => {
                    if (err) {
                        res.writeHead(500);
                        return res.end('Error al guardar');
                    }
                    // redireccion
                    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                    res.end(`
                        <html>
                        <head><link rel="stylesheet" href="/estilos.css"></head>
                        <body>
                            <div class="container">
                                <h1>¡Noticia guardada con éxito!</h1>
                                <a href="/">Volver al inicio</a>
                            </div>
                        </body>
                        </html>`);
                });
            });
        } else {
            res.writeHead(404);
            res.end('Ruta POST no encontrada');
        }
    }
    else {
        res.writeHead(405);
        res.end('Método no permitido');
    }
});

server.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});