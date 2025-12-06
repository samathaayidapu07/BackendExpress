const { addItem, fetchItemById, fetchAllItems, deleteItem, addVegItem, fetchAllVegItems,
        deleteVegItem, createNewOrder,fetchAllOrders, deleteOrder, registerNewUser,
        loginUserService, 
        getVegItems,
        saveVegItem} = require("./productservice");

const getAllItems = (req,res) => {
    const items = fetchAllItems();
    res.send(items);
};

const getItemById = (req,res) => {

    //extract the id parameter from the request
    let id = parseInt(req.params.id);

    //calling the service function to get the product by ID input
    let item = fetchItemById(id);

    //send the product as response
    res.send(item);
}

   const createItem = (req,res) => {

        //get the new peoduct data from the request body
        let newItem = req.body;

        //call the service function to add the new product
        addItem(newItem);

        //send a success response
       // res.send("Item added successfully...!")
        res.send("All The Items were added successfully...!")
    }


    //delete the item by id

    const deleteItembyId = (req,res) => {

        // extract the id parameter fron the request
        let id = parseInt(req.params.id);

        // call the service function to delete the item by id
        deleteItem(id);

        // send a success response
        res.send(`item with id ${id} was deleted successfully...!`)

    }

    /*--------------------------------------------------------------
                            VEG DETAILS
     ---------------------------------------------------------------*/
    
            //     const saveallVeg = async (req, res) => {

            //     const items = req.body;
            //     await VegItemModel.insertMany(items);
            //     res.send("All Veg Items inserted successfully!");

            //         };



            //     //get all veg items
            //     const getAllVegItems = async (req,res) => {
            //     const items = await fetchAllVegItems();
            //     res.send(items);
            //     };

                
    
            // const vegItems = (req,res) => {

            //         //get the new peoduct data from the request body
            //         let newVegItem = req.body;

            //         //call the service function to add the new product
            //         addVegItem(newVegItem);

            //         //send a success response
            
            //         res.send("All The Veg Items were added successfully...!")
            //     }


            //     //delete items by id
                
            //     const deleteVegItembyId = async (req,res) => {

            //         // extract the id parameter fron the request
            //         let id = parseInt(req.params.id);

            //         // call the service function to delete the item by id
            //         await deleteVegItem(id);

            //         // send a success response
            //         res.send(`Veg item with id ${id} was deleted successfully...!`)

            //     }

           // const { saveVegItem, getVegItems } = require("../services/veg.service");

                    const saveVeg = async (req, res) => {
                    let itemDetails = req.body;
                    await saveVegItem(itemDetails);
                    res.send("Veg Items Saved Successfully...!");
                    };

                     const saveallVeg = async (req, res) => {
                        const items = req.body;
                        await VegModel.insertMany(items);
                        res.send("All Veg Items inserted successfully!");

                        };

                    const fetchVeg = async (req, res) => {
                    let data = await getVegItems();
                    res.send(data);
                    };

                const deleteVegItembyId = async (req,res) => {

                    // extract the id parameter fron the request
                    let id = parseInt(req.params.id);

                    // call the service function to delete the item by id
                    await deleteVegItem(id);

                    // send a success response
                    res.send(`Veg item with id ${id} was deleted successfully...!`)

                }

//module.exports = { saveVeg, fetchVeg };

          /*----------------------------------------------------------
                                  ORDERS
           -----------------------------------------------------------*/

                    const createOrder = async(req,res) => {
                    let orderDetails = req.body;
                    
                // ✅ Add image & description to each item
                orderDetails.items = orderDetails.items.map(item => ({
                        ...item,
                        img: item.img,
                        description: item.description
                    }));
                     await createNewOrder(orderDetails);
                    res.send("Order Placed Successfully...!");
                    };

                      //get all orders
                        const getAllOrders = async (req,res) => {
                        const orders = await fetchAllOrders();
                        res.send(orders);
                        };


                // delete order by id
                
                
                const deleteOrderbyId = (req,res) => {

                    // extract the id parameter fron the request
                    let id = req.params.id;

                            // call the service function to delete the item by id
                    deleteOrder(id)  .then(() => {
                            res.send(`Order with id ${id} was deleted successfully...!`);
                        })
                        .catch(error => {
                            res.send("Error deleting order: " + error.message);
                        });
                    };


            /*---------------------------------------------------------
                                REGISTER USERS
            ----------------------------------------------------------*/

            const registerUser = async(req,res) => {
                let userDetails = req.body;
                await registerNewUser(userDetails);
                res.send("User Registered Successfully...!");
            }


            /*-------------------------------------------------
                                LOGIN USER
            --------------------------------------------------*/

            const loginUser = async (req, res) => {
                let { email, password } = req.body;

                // loginUserService(email, password)
                //     .then((result) => res.send(result))
                //     .catch((err) => res.send(err));
            

            //  loginUser = async (req,res) => {
            //     const {email,password} = req.body;

                const response = await loginUserService(email,password);

                return res.json({
                    status : response.status,
                    message : response.message,
                    token : response.token,
                    user : response.user
                });
             };


module.exports = {getAllItems,getItemById,createItem , deleteItembyId ,/*vegItems ,getAllVegItems,
                  ,*/saveallVeg,deleteVegItembyId,createOrder,getAllOrders,deleteOrderbyId,registerUser,
                  loginUser,saveVeg,fetchVeg};
