import express from "express";
import employeesRouter from "#routes/employees";

const app = express();


app.use(express.json());

app.route("/").get((req, res) => {
  res.send("Hello all!");
});

app.use("/employees", employeesRouter);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Oops! You did it again!");
});

export default app;
