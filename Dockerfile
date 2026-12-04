# syntax=docker/dockerfile:1

# ---- Build stage ----
FROM node:22-alpine AS build

WORKDIR /app

# URL del backend que consume la build de Vite (se incrusta en tiempo de compilación)
ARG VITE_API_URL=http://localhost:8081
ENV VITE_API_URL=${VITE_API_URL}

# Instalar dependencias usando el lockfile para builds reproducibles
COPY package.json package-lock.json ./
RUN npm ci

# Copiar el resto del proyecto y compilar
COPY . .
RUN npm run build

# ---- Runtime stage ----
FROM nginx:1.27-alpine AS production

# Configuración de nginx para SPA (React Router) y compresión
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar los archivos estáticos generados por Vite
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
