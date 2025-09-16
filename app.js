const express = require('express');
const app = express();
const PORT = 8081;

//middleware para processar dados do corpo de requisição (JSON)
app.use(express.json());

app.post('/login', (req, res) => {
    try {
        const { usuario, senha } = req.body.login;

        //se o valor do usuario e senha for exatamente igual ao que foi estabelecido, então deu certo a autentificação
        if (usuario === "Fernanda" && senha === "fernanda123") { //atribuiu o valor do usuario e da senha
            res.status(201).json({ message: `Autentificação concluida. Usuário e senha corretos!` });

        }

        //se não for exatamente igual ao usuario e senha estabelecido, dar erro de autentificação
        res.status(400).json({ errorMessage: `Erro na autentificação!` });


    } catch (error) {
        console.log(error)
        res.status(500).json({ errorMessage: "Ocorreu um erro no servidor" })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor respondendo em http://localhost${PORT}`)
});