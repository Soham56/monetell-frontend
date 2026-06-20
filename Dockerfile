FROM node:26-alpine AS build-phase

WORKDIR /app
COPY package*.json .
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.30-alpine
COPY --from=build-phase /app/dist /usr/share/nginx/html