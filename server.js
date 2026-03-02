const express = require("express"); 
const app = express(); 
 
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 
app.use(express.static("public"));   // ADD THIS 
 
 
let employees = []; 
 
app.get("/", (req, res) => { 
  res.send(` 
    <h2>Welcome to the customer Management API</h2> 
    <p>Available Routes:</p> 
    <ul> 
      <li>POST /customer → Add a new customer</li> 
      <li>GET /customer → Get all customer</li> 
      <li>GET /customer/:customer_Id → Get customer by ID</li> 
      <li>PUT /customer/:customer_Id → Update customer by ID</li> 
      <li>DELETE /customer/:customer_Id → Delete customer by ID</li> 
    </ul> 
  `); 
}); 
 
app.post("/customer", (req, res) => { 
  const { customer_Id, name, address, email, phone } = req.body; 
 
  if (!customer_Id || !name || !address || !email || !phone) { 
    return res.status(400).json({ message: "All fields are required!" }); 
  } 
 
  if (customer.find(emp => customer.customer_Id === customer_Id)) { 
    return res.status(400).json({ message: "customer ID already exists!" }); 
  } 
 
  customer.push({ customer_Id, name, address, email, phone }); 
  res.status(201).json({ message: "customer added successfully!" }); 
}); 
 
app.get("/customer", (req, res) => { 
  res.json(customer); 
}); 
 
app.get("/customer/getCustomerByName/:name", (req, res) => { 
  const customer = customer.find(customer => customer.name === req.params.name); 
  if (!customer) { 
    return res.status(404).json({ message: "customer not found" }); 
  } 
  res.json(customer); 
}); 
 
app.put("/customer/updateByName/:name", (req, res) => { 
  const name = req.params.name.trim(); 
  const index = customer.findIndex(customer => customer.name === name); 
  if (index === -1) { 
    return res.status(404).json({ message: "customer not found" }); 
  } 
  const { address, email, phone } = req.body; 
  customer[index] = { ...customer[index], address, email, phone }; 
res.json({ message: "customer updated successfully!" }); 
}); 
app.delete("/customer/deleteByName/:name", (req, res) => { 
const index = customer.findIndex(customer => customer.name === req.params.name); 
if (index === -1) { 
return res.status(404).json({ message: "customer not found" }); 
} 
customer.splice(index, 1); 
res.json({ message: "customer deleted successfully!" }); 
}); 
const PORT = 5000; 
app.listen(PORT, () => console.log(`Server running at 5000`));  