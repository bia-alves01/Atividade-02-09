onst express = require(`express`);
const app = express();
const PORT = 8081;
const  fs = require("fs");

app.get("/eventos", (req,res)=>{
    try {
        const {dataEvento} = req.query;
        //Ler o arquivo JSON
        const data = fs.readFileSync('./festas.json', 'utf-8');
        //Conversão do JSON em Objeto JS
        let festa = JSON.parse(data);

        if(dataEvento){
            festa = festa.filter(festa => festa.data.toLowerCase().includes(dataEvento.toLowerCase()));
        }
        res.status(200).json(festa);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON",error);
        res.status(500).send(`Erro interno no servidor!`);
    }
});

app.listen(PORT, ()=>{
    console.log(`O servidor está rodando na porta HTTP://localhost${PORT}`);
});

