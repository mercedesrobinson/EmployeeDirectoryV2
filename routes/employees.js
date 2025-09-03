import express from "express";
import employees from "#db/employees";

const router = express.Router();

// GET /employees - returns all employees
router.get("/", (req, res) => {
  res.send(employees);
});

// GET /employees/random - returns a random employee
// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

// GET /employees/:id - returns employee by ID
router.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

// POST /employees - adds a new employee
router.post("/", (req, res) => {
  // Check if request body exists
  if (!req.body) {
    return res.status(400).send("Request body is required");
  }

  // Check if name is provided and not empty
  if (!req.body.name || req.body.name.trim() === "") {
    return res.status(400).send("Name is required and cannot be empty");
  }

  // Generate unique ID (using array length + 1)
  const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
  
  // Create new employee
  const newEmployee = {
    id: newId,
    name: req.body.name.trim()
  };

  // Add to employees array
  employees.push(newEmployee);

  // Send response with status 201
  res.status(201).send(newEmployee);
});

export default router;
