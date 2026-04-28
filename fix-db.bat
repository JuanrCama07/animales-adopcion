@echo off
REM Script para limpiar y recrear la base de datos

echo Deteniendo contenedor...
docker stop animales-db

echo Eliminando contenedor...
docker rm animales-db

echo Eliminando volumen...
docker volume rm animales-adopcion_animales-pg-data

echo Esperando 5 segundos...
timeout /t 5

echo Creando nuevo contenedor...
docker-compose up -d

echo Esperando 15 segundos para que PostgreSQL esté listo...
timeout /t 15

echo Verificando estado del contenedor...
docker ps | findstr "animales-db"

echo Listo! El contenedor debería estar corriendo con credenciales limpias.
echo Las credenciales son:
echo   Usuario: postgres
echo   Contraseña: secret
echo   Base de datos: animalesDB
echo   Puerto: 5432
