const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/mensagem', (req, res) => {
    try {
        const {nome, idade, timeFav} = req.body.mensagem;

        //let resultado = `Olá, ${nome}! Você tem ${idade} anos e torce para o ${timeFav}!`;

        res.status(201).json({message: `Olá, ${nome}! Você tem ${idade} anos e torce para o ${timeFav}!`});
    } catch (error) {
        console.log(error)
        res.status(500).json({ errorMessage: "Ocorreu um erro no servidor" })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor respondendo em http://localhost${PORT}`)
});