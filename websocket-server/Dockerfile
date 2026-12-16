# free signals: https://194-242-56-10.sslip.io/m/gh
FROM node:26-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --production=false
COPY tsconfig.json ./
COPY src/ src/
RUN npx tsc
RUN npm prune --production
COPY public/ public/
EXPOSE 3099
CMD ["node", "dist/server.js"]

