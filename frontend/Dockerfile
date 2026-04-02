FROM node:20

WORKDIR /app

COPY package*.json ./
# install with legacy-peer-deps to avoid eslint peer conflicts
RUN npm install --legacy-peer-deps

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]