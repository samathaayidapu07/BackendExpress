const express = require("express");
const router = require("./Router");
const { default: mongoose } = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();


//middleWare to parse JSON request bodies
app.use(express.json());

//cors

 app.use(cors());


//start the server and listen on port 3000
app.listen( process.env.PORT, () => {
    console.log("server is running on http://localhost:3000");
});


//defining a route for the root URL
app.use("/api/v1/items",router);




// MongoDB URL with your test database
const MONGO_URL = "mongodb+srv://samathaayidapus07_db_user:Samanthaa@cluster0.9jk7ncb.mongodb.net/?appName=Cluster0";


   mongoose.connect(MONGO_URL)
            .then(() => console.log("MongoDB Connected"))
            .catch(err => console.error("MongoDB connection error:", err));



















// //Task-1 => hello world
// app.get("/greet" , (req,res) =>  {
//     res.send("Hello world!, Welcome Sandhya Kolakani.....");
// });


// //Task-2 => product
// app.get("/product" , (req,res) => {
//      res.send({ id:1001 , name:"mobile" , price:100000.30 });
// });


// //Task-3 => products
// app.get("/product" , (req,res) => {
//     res.send([
//              { id:101 , name:"laptop" , price:250000.30 },
//              { id:102 , name:"speaker" , price:25000.30 },
//              { id:103 , name:"bluetooth" , price:2000.50 }]
//     );
// });


// // Task-4 => products based on id

//     const products = [
//              { id:11 , name:"fridge" , price:25000.30 },
//              { id:12 , name:"television" , price:55000.30 },
//              { id:13 , name:"cooler" , price:21000.50 }
//             ];
//     app.get("/products/:id" , (req,res) => {
//         let productId = parseInt(req.params.id);
//         let product = products.find(p => p.id === productId);
//         if(product){
//             res.send(product);
//         }
//         else{
//             res.send({message:"product not found"})
//         }
//     });


//     // Task-5 => product based in min value

// const productsList = [
//     { id:110 , name:"smart watch" , price:5000.30 },
//     { id:120 , name:"ear buds" , price:2500.30 },
//     { id:130 , name:"car", price:500000.30 },
//     { id:140 , name:"bike", price:210000.50 }
// ];

// app.get("/products/filter" , (req,res) => {
//     const min = parseFloat(req.query.min);
//     const result = productsList.filter(
//         p => p.price >= min
//     );
//     res.send(result);
// });



//     // Task-6 => product based in max value

// const productsList1 = [
//     { id:222 , name:"smart watch" , price:5000.30 },
//     { id:333 , name:"ear buds" , price:2500.30 },
//     { id:444 , name:"car", price:500000.30 },
//     { id:555 , name:"bike", price:210000.50 }
// ];

// app.get("/products1/filter" , (req,res) => {
//     const max = parseFloat(req.query.max);
//     const result = productsList1.filter(
//         p => p.price <= max
//     );
//     res.send(result);
// });



//     // Task-7 => product based in min and max value

// const productsList2 = [
//     { id:2022 , name:"smart watch" , price:5000.30 },
//     { id:3033 , name:"ear buds" , price:2500.30 },
//     { id:4044 , name:"car", price:500000.30 },
//     { id:5055 , name:"bike", price:210000.50 }
// ];

// app.get("/products2/filter" , (req,res) => {
//     const min = parseFloat(req.query.min);
//     const max = parseFloat(req.query.max);
//     const result = productsList2.filter(
//         p => p.price >= min && p.price <= max
//     );
//     res.send(result);
// });


//    // Task-8 => get the details based on th email...
   
// const users = [
//     {name:"sravani", email:"sravani27@gmail.com"},
//     {name:"sony", email:"sony03@gmail.com"},
//     {name:"sridevi", email:"sridevi24@gmail.com"}
// ];
// app.get("/users/:email",(req,res) => {
//     const userEmali = req.params.email;
//     const user = users.find(u => u.email === userEmali );
//     if(user){
//         res.send(user);
//     }
//     else{
//         res.send({message:"email not found"});
//     }
// });


// // Task-9 => get the employee data based on dept

// const employees = [
//     {id:999 , name:"jai" , dept:"manager"},
//     {id:888 , name:"lava" , dept:"accountant"},
//     {id:777 , name:"kusa" , dept:"collector"}
// ];
// app.get("/employee/:dept",(req,res) => {
//     const empdept = req.params.dept;
//     const employee = employees.find(e => e.dept === empdept );
//     if(employee){
//         res.send(employee);
//     }
//     else{
//         res.send({message:"Employee Not Found...!"})
//     }
// });


// // Task-10 => get the employee data based on dept and salary

// const employeeList = [
//     {id:999 , name:"jai" , dept:"manager" , salary:95000.00},
//     {id:888 , name:"lava" , dept:"accountant" , salary:55000.00},
//     {id:777 , name:"kusa" , dept:"collector" , salary:43000.00},
//     {id:777 , name:"jai lava kusa" , dept:"collector" , salary:45000.00}
// ];
// app.get("/employees/:dept/:salary",(req,res) => {
//     const dept = req.params.dept;
//     const salary = Number(req.params.salary);

//     const emp = employeeList.filter(e => e.dept === dept && e.salary > salary);
//     if(emp){
//         res.send(emp);
//     }
//     else{
//         res.send({message:"No Employee Found...!"})
//     }
// });

// //http://localhost:3000/employees?dept=collector&salary=40000   OR
// //http://localhost:3000/employees/collector/44000