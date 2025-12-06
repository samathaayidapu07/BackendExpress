const express = require("express"); 
const { getAllItems, getItemById, createItem, deleteItembyId, vegItems, getAllVegItems, deleteVegItembyId, createOrder, getAllOrders, deleteOrderbyId, registerUser, loginUser, saveallVeg, fetchVeg, saveVeg } = require("./productController");
const authMiddleware = require("./authentication");

// creating a new router instance 
     const router = express.Router();


   /*--------------------------------------------------
                     REGISTRATION
    --------------------------------------------------*/

    router.post("/register", registerUser);

    
   /*--------------------------------------------------
                     LOGIN USER
    --------------------------------------------------*/

    router.post("/login", loginUser);


    // Auth MiddleWare

    router.use(authMiddleware);


    // defining a route for getting all products
    router.get("/getAll",getAllItems) ;
    router.get("/getById/:id",getItemById);


    // post method
    router.post("/save",createItem);


    // saveAll 
    router.post("/saveall",createItem);

    //delete
    router.delete("/delete/:id",deleteItembyId);

    /*----------------------------------------------------
                    VEG DETAILS
    ----------------------------------------------------*/

    // router.get("/getAllVeg",getAllVegItems)
    // router.post("/saveVeg",vegItems);
    // //router.post("/saveallVeg", saveallVeg);
    // router.post("/saveallVeg",vegItems);
    // router.delete("/deleteVeg/:id",deleteVegItembyId);
    // //router.post("/saveallVeg", saveallVeg);
        router.post("/saveallVeg",saveallVeg);
        router.post("/veg/add", saveVeg);
        router.get("/veg/all", fetchVeg);
        router.delete("/deleteVeg/:id",deleteVegItembyId);

   /*--------------------------------------------------
                     ORDERS
    --------------------------------------------------*/
   router.post("/Orders",createOrder);
   router.get("/Orders",getAllOrders);
   router.delete("/deleteOrder/:id",deleteOrderbyId);


    // export the router object
    module.exports = router; 