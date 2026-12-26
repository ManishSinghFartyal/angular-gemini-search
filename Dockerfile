FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
EXPOSE 4200
CMD ["sh", "-c", "npm run env && npx ng serve --host 0.0.0.0"]
