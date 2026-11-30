import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

app.get("/api{/:date}", (req, res) => {
  const dateParam = req.params.date;
  let date;

  // 1. Si no se envía fecha, usar la fecha y hora actual
  if (!dateParam) {
    date = new Date();
  } 
  // 2. Si son solo números (timestamp Unix), convertir a entero
  else if (/^\d+$/.test(dateParam)) {
    date = new Date(parseInt(dateParam));
  } 
  // 3. De lo contrario, intentar analizar como cadena de fecha
  else {
    date = new Date(dateParam);
  }

  // 4. Validar si la fecha es inválida
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // 5. Devolver el JSON con el formato requerido
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});


// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
