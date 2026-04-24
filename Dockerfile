# Usa uma imagem Node oficial e leve
FROM node:18-alpine

# Define onde o código vai morar dentro do Docker
WORKDIR /usr/src/app

# Copia os arquivos de pacotes primeiro (otimiza o cache do Docker)
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o restante do código
COPY . .

# Informa qual porta a aplicação usa internamente
EXPOSE 3000

# Comando para rodar a aplicação
CMD ["npm", "start"]