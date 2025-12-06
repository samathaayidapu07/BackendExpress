const { default: mongoose } = require("mongoose");
const { vegItems } = require("./productController");
const OrderSchema = require("./OrderSchema");
const itemSchema = require("./itemSchema");
const VegModel = mongoose.model("VegItems", itemSchema);
const RegisterSchema  = require("./RegisterSchema");
const jwt = require("jsonwebtoken");

const items = [
    {id:1 , name:"laptop" , price:45000},
    {id:2 , name:"keyboard" , price:1200},
    {id:3 , name:"mouse" , price:700}
];
const fetchAllItems = () => {
    return items;
};

const fetchItemById = (id) => {
    let item = items.find(p => p.id === id);
    return item;
};

//  const addItem = (newItem) => {
    
//     //add the new item to the items array
//     items.push(newItem);
// };

//create item model
const itemModel = mongoose.model("newItem",itemSchema);
     
// give the input model 

 const addItem = (newItem) => {

    //new itemModel(newItem).save();

    //save all the items
    itemModel.insertMany(newItem);
};


 const deleteItem = async(id) => {
    
    //delete from mongoose database
    await itemModel.deleteOne({id: id});
}

/*-----------------------------------------------------
                VEG DETAILS
  -----------------------------------------------------*/
  
  //const VegModel =mongoose.model("VegItems", itemSchema);
const saveVegItem = (itemDetails) => {
  return new VegModel.insertMany(itemDetails).save();
};

//Save multiple veg items
const saveallVegItem = async (items) => {
  return await VegModel.insertMany(items);
};




const getVegItems = async() => {
  return await VegModel.find();
};

    // delete veg items by id

 const deleteVegItem = async(id) => {
    
    //delete from mongoose database
    await VegModel.deleteOne({ id: id });
}




// let VegItemModel = mongoose.model("VegItems", itemSchema);

//     const saveallVegItem = async (items) => {
//     return await VegItemModel.insertMany(items);
// };

    
//   //get all veg items

//         const fetchAllVegItems = async () => {
//         return await VegItemModel.find();
//         };


//        // let VegItemModel = mongoose.model("VegItems",itemSchema);

//         const addVegItem = (newVegItem) => {

//             //save all the items
//             VegItemModel.insertMany(newVegItem);
//         };



//     // delete veg items by id

    
//  const deleteVegItem = async(id) => {
    
//     //delete from mongoose database
//     await VegItemModel.deleteOne({ id: id });
// }



// // Create model here in service layer
// const VegItemModel = mongoose.model("VegItems", itemSchema);

// // Save multiple veg items
// const saveallVegItem = async (items) => {
//   return await VegItemModel.insertMany(items);
// };

// // Get all veg items
// const fetchAllVegItems = async () => {
//   return await VegItemModel.find();
// };

// // Add single veg item
// const addVegItem = async (newVegItem) => {
//   return await VegItemModel.create(newVegItem);
// };

// // Delete veg item by id
// const deleteVegItem = async (id) => {
//   return await VegItemModel.deleteOne({ id: id });
// };

//module.exports = { saveallVegItem, fetchAllVegItems, addVegItem, deleteVegItem };



        /* ------------------------------------------
                       ORDERS
         -------------------------------------------*/

         let orderModel = mongoose.model("orders",OrderSchema);

         // create new order
           const createNewOrder = async(orderDetails) => {
            await new orderModel(orderDetails).save();
        }

        const fetchAllOrders = async() => {
            const orders = await orderModel.find();
             return orders || []; 
        };


       

    // delete order by id

    
 const deleteOrder = (id) => {
    
    //delete from mongoose database
    return orderModel.deleteOne({ _id: id });
};


        /* ------------------------------------------
                        REGISTER USER
         -------------------------------------------*/

         let registerModel = mongoose.model("register",RegisterSchema);

         const registerNewUser = async (userDetails) => {
         return await new registerModel(userDetails).save();
            };

        /*----------------------------------------------
                         LOGIN USER
         -----------------------------------------==----*/

 registerModel = mongoose.model("register", RegisterSchema);

const loginUserService = async (email, password) => {
  let user = await registerModel.findOne({ email });

  if (!user) {
    return {message: "User not found...!" };
  }

  if (user.password !== password) {
    return {  message: "Incorrect Password...!" };
  }

  //return {  message: "Login Successful...!" };


//  //loginUserService = async (email,password) => {
//   //const user = await registerModel.findOne({email});
//   if(user) {
//     return {status : false,message:"User Not Found...!"};
//   }

//   const isValid = password === user.password;

//   if(!isValid){
//     return{status:false,message:"Invalid Email or Password"};

//   }

  const token = jwt.sign(
    { 
      id: user._id,
      email : user.email
    },
    process.env.JWT_SECRET,
    {expiresIn:process.env.JWT_EXPIRES_IN}
  );

  return{
    status : true,
    message : "Login Successful...!",
    token,
    user
  }
};
 




module.exports = {fetchAllItems,fetchItemById ,addItem ,deleteItem,/*addVegItem,fetchAllVegItems,
                      ,*/saveallVegItem,deleteVegItem,createNewOrder,fetchAllOrders,deleteOrder,
                     registerNewUser,loginUserService,saveVegItem,getVegItems}; 