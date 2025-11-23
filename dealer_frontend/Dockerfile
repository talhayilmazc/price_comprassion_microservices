FROM node:18-alpine
WORKDIR /usr/src/app
RUN npm init -y && npm install express
COPY . .
EXPOSE 8080
CMD ["node", "-e", "const express=require('express');const app=express();app.use(express.static('.'));const port=process.env.PORT||8080;app.listen(port,()=>console.log('Frontend listening on',port));"]
