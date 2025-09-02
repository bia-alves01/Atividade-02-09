const express = require(`express`);
const app = express();
const PORT = 8081;
const  fs = require("fs");

app.get("/livros", (req,res)=>{
    try {
        const {titulo, autor} = req.query;
        const {ano} = req.query;
        //Ler o arquivo JSON
        const data = fs.readFileSync('./livros.json', 'utf-8');
        //Conversão do JSON em Objeto JS
        let livros = JSON.parse(data);

        if(titulo){
            livros = livros.filter(livro => livro.titulo.toLowerCase().includes(titulo.toLowerCase()));
        }

        if(autor){
            livros = livros.filter(livro => livro.autor.toLowerCase().includes(autor.toLowerCase()));
        }

        if(ano){
            livros = livros.filter(livro => livro.ano <= ano);
        }

        res.status(200).json(livros);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON",error);
        res.status(500).send(`Erro interno no servidor!`);
    }
});

app.listen(PORT, ()=>{
    console.log(`O servidor está rodando na porta HTTP://localhost${PORT}`);
});
