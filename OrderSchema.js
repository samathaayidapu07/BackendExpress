const { default: mongoose } = require("mongoose");


 const OrderSchema = new mongoose.Schema(
    {
     items : [{
        id : Number,
        name : String,
        price : Number,
        quantity: Number,
        img: String,          
        description: String 
    }],
        totalAmount: Number,      
        gstAmount: Number,        
        netAmount: Number,      
        discountPercentage: Number,  
        couponDiscount: Number,      
            
    orderDate : {
        type : Date,
        default : Date.now
    }

});

module.exports = OrderSchema;  