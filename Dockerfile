FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG TMDB_V3_API_KEY
ENV TMDB_V3_API_KEY=$TMDB_V3_API_KEY
EXPOSE 3000
CMD ["node", "server.js"]
