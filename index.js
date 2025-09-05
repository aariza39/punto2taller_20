import express, { json } from 'express';
const app = express();
const port = 3000;

app.use(json())
const Frases = [{ frase:"La vida es bella, El conocimiento es poder, Carpe diem"}]


app.get("/random/quote", (req, res) => {
    res.json({Frases  });
})


app.get("/radom/quote/ramdom", (req, res) => {
    const fraseRamdom = Math.floor(Math.random() * Frases.length)
    const frase = Frases[fraseRamdom]
    res.json({"frase motivacional del dia": frase});
})



app.post("/random/quote", (req, res) => {  
    const { frase } = req.body;
    Frases.push({ frase });
    res.json({ "tu frase se ha enviado": frase });
})

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
})
