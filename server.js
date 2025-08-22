const express = require("express");
const axios = require("axios");
const path = require("path");
const {error} = require("console")

const server = express();
const porta = 3333; 

server.use(express.static(path.join(__dirname, "public")));

server.listen(porta, () =>{
    console.log(`Servidor ON na porta ${porta}`)
})

