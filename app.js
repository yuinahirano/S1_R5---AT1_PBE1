const express = require('express');
const app = express();
const PORT = 8081;

//middleware para processar dados do corpo de requisição (JSON)
app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const { numUm, numDois, numTres } = req.body.soma;

        //se os valores estiverem como nulos ou não forem númericos, irá aparecer mensagem de erro
        if (!numUm || !numDois || !numTres || isNaN(numUm) || isNaN(numDois) || isNaN(numTres)) {
            res.status(400).json({ errorMessage: "Erro: valores inseridos incorretamente" })

        };

        let resultado = numUm + numDois + numTres;

        res.status(201).json({ message: `Cálculo realizado com sucesso! O resultado da soma é ${resultado}` });
    } catch (error) {
        console.log(error)
        res.status(500).json({ errorMessage: "Ocorreu um erro no servidor" })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor respondendo em http://localhost${PORT}`)
});