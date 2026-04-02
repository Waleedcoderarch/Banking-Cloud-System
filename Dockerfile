FROM node:20

WORKDIR /app

COPY package*.json ./

# 🔥 install build tools for native modules
RUN apt-get update && apt-get install -y python3 make g++ \
    && npm install \
    && apt-get clean

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]