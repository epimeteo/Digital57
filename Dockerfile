FROM nginx:alpine

# Copiamos todos tus archivos HTML a la carpeta pública
COPY . /usr/share/nginx/html/

# EN LUGAR DE EDITAR, CREAMOS UNA CONFIGURACIÓN NUEVA
# Esto obliga a Nginx a escuchar en el puerto 8080 sí o sí.
RUN echo 'server { \
    listen 8080; \
    server_name localhost; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ =404; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Le decimos a Docker que este es el puerto bueno
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]