const express = require("express");
const app = express();
const PORT = 8081;
const  fs = require("fs");

app.get("/produtos/:paginas", (req,res)=>{
    try {
        const {paginas} = req.params;
        //Ler o arquivo JSON
        const data = fs.readFileSync('./produtos.json', 'utf-8');
        //Conversão do JSON em Objeto JS
        let pagina = JSON.parse(data);

        const pagina01 = pagina.slice(0, 10);
        const pagina02 = pagina.slice(11, 20);
        const pagina03 = pagina.slice(21, 30);

        if(paginas){

            pagina = pagina.filter(pagina => pagina.nomeProduto.toLowerCase().includes(paginas.toLowerCase()));
        }

        if(paginas == 1){
            return res.status(200).json(pagina01);
        }
        if(paginas == 2){
            return res.status(200).json(pagina02);
        }
        if(paginas == 3){
            return res.status(200).json(pagina03);
        }

        res.status(200).json(pagina);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON",error);
        res.status(500).send(`Erro interno no servidor!`);
    }
});

app.listen(PORT, ()=>{
    console.log(`O servidor está rodando na porta HTTP://localhost${PORT}`);
});

