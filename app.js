const express = require(`express`);
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res)=>{

    try {
        const {nome} = req.query;
        //Ler o arquivo JSON
        const data = fs.readFileSync('./usuarios.json', 'utf-8');
        //Conversão de JSON em Objeto JS
        let usuario = JSON.parse(data);
        //Veríficar se as condições que o usuário coloca é verdadeiro 
        if(nome){

            usuario = usuario.filter(usuario => usuario.nome.toLowerCase().includes(nome.toLowerCase()));
        }
        //Se for verdadeiro voltará a resposta que o usúario pede 
        res.status(200).json(usuario);

    } catch (error) {
        console.error(`Erro ao ler o arquivo JSON`);
        res.status(500).send(`Erro interno no servidor!`);
    }
});

app.listen(PORT, ()=>{
    console.log(`Servidor está rodando em HTTP://localhost:${PORT}`);
});

