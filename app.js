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

function getStudent(id){
   return mockedAlunos.find(aluno => aluno.id == Number(id));
}

function getIndex(id){
    return mockedAlunos.findIndex(aluno => aluno.id == Number(id))
}

function removeStudent(id){
    mockedAlunos = mockedAlunos.filter(aluno => aluno.id != id)
}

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

app.get("/alunos/:id", (req, res) => {
    const student = getStudent(req.params.id)

    if(!student){
        return res.status(404).send("there is no student with this id")
    }

    res.status(200).json(student)
})

app.put("/alunos/:id", (req, res) => {
    let id = req.params.id
    let index = getIndex(id)

    if(index == -1){
        res.status(404).send("student wasnt found")
    }
    
    removeStudent(id);

    let alunoData = req.body;
    let aluno = {
        id : Number(id),
        nome: alunoData.nome,
        ra: alunoData.ra,
        nota1: alunoData.nota1,
        nota2: alunoData.nota2
    };

    mockedAlunos.push(aluno);
    res.status(200).send("student was updated!!");
})

export default app;