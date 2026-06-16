# Imagen oficial de MySQL 8
FROM mysql:8.0

# Variables de entorno para la configuración inicial
ENV MYSQL_ROOT_PASSWORD=rootpassword
ENV MYSQL_DATABASE=empresa_db
ENV MYSQL_USER=appuser
ENV MYSQL_PASSWORD=poli123+

# Se copia el script SQL al directorio de inicialización para que MySQL ejecute automáticamente el archivo .sql
COPY init/ /docker-entrypoint-initdb.d/

# Puerto por defecto de MySQL
EXPOSE 3306