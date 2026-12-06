# ---------- Etapa 1: compilar Angular ----------
FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---------- Etapa 2: servir con nginx ----------
FROM nginx:1.27-alpine

# Puerto por defecto; Render y Azure pueden sobrescribirlo con la variable PORT
ENV PORT=8080

# nginx reemplaza ${PORT} al arrancar (las plantillas van en /etc/nginx/templates)
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

# Salida de Angular 21: dist/<nombre-proyecto>/browser
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html

EXPOSE 8080
