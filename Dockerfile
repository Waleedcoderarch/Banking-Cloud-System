FROM node:18-alpine

WORKDIR /app

# install production deps
COPY package*.json ./
RUN npm ci --only=production

COPY . .

ENV PORT=5000
EXPOSE 5000

CMD ["node", "server.js"]
FROM node:18

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]