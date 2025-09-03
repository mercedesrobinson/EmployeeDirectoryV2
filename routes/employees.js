import express from "express";
import employees from "#db/employees";

const router = express.Router();

router.get("/", (req, res) => {
  res.send(employees);
});


router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

router.post("/", (req, res) => {

  if (!req.body) {
    return res.status(400).send("Request body is required");
  }

  if (!req.body.name || req.body.name.trim() === "") {
    return res.status(400).send("Name is required and cannot be empty");
  }

  const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
  

  const newEmployee = {
    id: newId,
    name: req.body.name.trim()
  };

  employees.push(newEmployee);

  res.status(201).send(newEmployee);
});

export default router;
