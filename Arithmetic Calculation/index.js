const express = require("express");
const app = express();
const calculation = require("./arithmeticFunctions");

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello");
});
app.post("/calculate", (req, res) => {
  console.log("body:", req.body);

  const {operation, value_1, value_2} = req.body;

  const x = parseFloat(value_1);
  const y = parseFloat(value_2);

  let result;
  
  switch (operation) {
    case "add":
      result = calculation.add(x, y);
      break;
    case "sub":
      result = calculation.sub(x, y);
      break;
    case "mul":
      result = calculation.multiply(x, y);
      break;
    case "div":
      result = calculation.divide(x, y);
      break;
  }

  console.log(calculation);

  console.log(
    `Operation: ${operation}, Value 1: ${x}, Value 2: ${y}, Result: ${result}`
  );

  res.send({
    operation,
    value_1: x,
    value_2: y,
    result,
  });
});

const server = app.listen(8080, () => {
  console.log("The server is ON");
});
