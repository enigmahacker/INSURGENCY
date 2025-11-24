FROM node:14

WORKDIR /app

COPY backend/package.json backend/package-lock.json ./

RUN npm install

COPY backend/src ./src

COPY backend/tsconfig.json ./

COPY backend/.env.example ./

EXPOSE 3000

CMD ["npm", "start"]