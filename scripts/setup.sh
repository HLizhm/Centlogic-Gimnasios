#!/bin/bash

# Script para inicializar el proyecto completo

echo "🏋️ Iniciando setup de Centlogic GYM..."

# Colores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar si Docker está instalado
if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}⚠️  Docker no está instalado. Por favor instálalo primero.${NC}"
    exit 1
fi

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js no está instalado. Por favor instálalo primero.${NC}"
    exit 1
fi

# Crear archivo .env si no existe
if [ ! -f .env ]; then
    echo -e "${YELLOW}📝 Creando archivo .env desde .env.example...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✅ Archivo .env creado. Por favor configura las variables necesarias.${NC}"
fi

# Setup del Backend
echo -e "${GREEN}📦 Instalando dependencias del backend...${NC}"
cd backend
npm install

echo -e "${GREEN}🔨 Generando Prisma Client...${NC}"
npx prisma generate

# Setup del Frontend
echo -e "${GREEN}📦 Instalando dependencias del frontend...${NC}"
cd ../frontend
npm install

cd ..

echo -e "${GREEN}✅ Setup completado!${NC}"
echo -e ""
echo -e "Para iniciar el proyecto:"
echo -e "  ${YELLOW}Con Docker:${NC} docker-compose up -d"
echo -e "  ${YELLOW}Sin Docker:${NC}"
echo -e "    - Backend: cd backend && npm run start:dev"
echo -e "    - Frontend: cd frontend && npm run dev"
echo -e ""
echo -e "No olvides ejecutar las migraciones de Prisma:"
echo -e "  ${YELLOW}docker-compose exec backend npx prisma migrate dev${NC}"
