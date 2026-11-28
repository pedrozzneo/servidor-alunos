import express from 'express';

const app = express();

const mockedAlunos = [
    {
        id : 1,
        nome: "pedro",
        ra: "SC3053946",
        nota1: 5.0,
        nota2: 10.0
    },
    {
        id : 2,
        nome: "Felipe",
        ra: "I dont know felps ra hahaha",
        nota1: 10.0,
        nota2: 10.0
    }
]

app.get("/", (req, res) => {
    res.status(200).send("successful request buddy!!");
})

app.get("/alunos", (req, res) => {
    res.status(200).json(mockedAlunos);
})

export default app;