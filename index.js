import express from "express";
import fs from "fs";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

const readData = () => {
    try {
        const data = fs.readFileSync("./db.json");
        return JSON.parse(data);
    } catch (error) {
        console.error(error);
    }
};

readData();
const writeData = (data) => {
    try {
        fs.writeFileSync("./db.json", JSON.stringify(data, null, 2));
    } catch (error) {
        console.error(error);
    }
};

app.get("/", (req, res) => {
    res.send("Bienvenido a mi primera API con Node.js");
});

app.get("/books", (req, res) => {
    const data = readData();
    res.json(data.books);
})

app.get("/books/:id", (req, res) => {

    const data = readData();
    const id = parseInt(req.params.id);
    const book = data.books.find((book) => book.id === id);

    res.json(book)
})

app.post("/books", (req, res) => {
    const data = readData();
    const body = req.body;
    const newBook = {
        id: data.books.length + 1,
        ...body,
    }
    data.books.push(newBook);
    writeData(data);
    res.json(newBook);
});

app.put("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const bookIndex = data.books.findIndex((book) => book.id === id);

    if (bookIndex !== -1) {
        data.books[bookIndex] = {
            ...data.books[bookIndex],
            ...req.body
        };
        writeData(data);
        res.json(data.books[bookIndex]);
    } else {
        res.status(404).json({ message: "Libro no encontrado" });
    }
});

app.delete("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const bookIndex = data.books.findIndex((book) => book.id === id);

    data.books.splice(bookIndex, 1);

    writeData(data);
    res.json({ message: "Libro eliminado correctamente" });
})

app.listen(3000, () => {
    console.log("El servidor esta escuchando en el puerto 3000");
});

