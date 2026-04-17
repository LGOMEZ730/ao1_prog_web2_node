⮞Punto 1: Diagrama de Flujo

[CTRL + CLICK PARA VER DIAGRAMA](/diagrama.png)

LINK DEL DIAGRAMA EN EDITOR (NO PERMITE OPCION EDITAR CUANDO SE COMPARTE PARA USUARIOS GRATIS) 
https://mermaid.ai/d/9bf1613b-1bd0-4806-a987-6d0ba92c3e8b

 El diagrama representa el funcionamiento completo del servidor Node.js, incluyendo:
    •	Inicio del servidor y escucha de peticiones
    •	Diferenciación entre métodos GET y POST
    •	Manejo de rutas
    •	Lectura y escritura de archivos
    •	Uso de caché en memoria
    •	Respuestas HTTP (200, 404, 500)

⮞Punto 2: Arquitectura y Librerías

Módulos nativos de Node.js
-	http: Permite crear el servidor web.
    •	createServer(): crea el servidor HTTP
    •	listen(): pone el servidor en escucha
    •	writeHead(): define el código de respuesta y cabeceras
    •	end(): finaliza la respuesta
Se utiliza porque es el módulo base para manejar peticiones HTTP sin frameworks.

-	fs: Se utiliza para trabajar con archivos.
    •	readFile(): lee el archivo de noticias
    •	appendFile(): agrega nuevas noticias
Se eligió porque permite persistir datos en archivos de texto.

-	path: Se utiliza para construir rutas de archivos de forma segura.

-	url: Permite analizar la URL de la petición.
    •	new URL(): parsea la URL
    •	pathname: obtiene la ruta
    •	searchParams.get(): obtiene parámetros GET
Se utiliza para manejar rutas dinámicas y parámetros.

Paquetes npm
mime-types
Instalación: npm install mime-types
Versión utilizada: (automática en package.json)
Método usado: lookup(path): devuelve el tipo MIME según la extensión del archivo
Se utiliza para enviar correctamente el tipo de contenido en las respuestas HTTP.

⮞Punto 3: Explicación de la Implementación

Bloque A: Servidor HTTP y routing
Se utiliza http.createServer() para crear el servidor.
Cada petición se analiza obteniendo la URL mediante new URL().
Se diferencia entre métodos GET y POST mediante req.method.
Luego se utilizan condicionales para decidir qué acción ejecutar según la ruta.

Bloque B: Archivos estáticos con caché
Se implementa un objeto:
const cache = {}
Primero se verifica si el archivo está en caché.
    •	Si está → se devuelve directamente
    •	Si no → se lee del disco con fs.readFile() y se guarda en caché
El tipo MIME se determina con mime.lookup().

Bloque C: Datos POST
Los datos del formulario llegan en partes (chunks).
Se capturan con:
    •	req.on('data')
    •  	req.on('end')
Luego se ensamblan en una variable y se parsean con URLSearchParams.

Bloque D: Parámetros GET
Se obtienen con:
url.searchParams.get('id')
Esto permite identificar qué noticia mostrar.

Bloque E: Persistencia
Las noticias se guardan en noticias.txt usando:
    •	fs.appendFile() → agrega nuevas noticias
    •	fs.readFile() → lee todas las noticias
    
Cada noticia se guarda en formato: Titulo|Contenido

⮞Punto 4: Repositorio
- Enlace al repositorio: https://github.com/LGOMEZ730/ao1_prog_web2_node.git

