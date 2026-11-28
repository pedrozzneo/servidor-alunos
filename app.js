import express from 'express';

const app = express();
app.use(express.json());

let mockedAlunos = [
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
        ra: "SC3055086",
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

app.post("/alunos", (req, res) => {
    mockedAlunos.push(req.body)
    res.status(201).send("congrats, you posted a student!");
})

export default app;