// const { default: mongoose } = require("mongoose");

const { default: mongoose } = require("mongoose");

// const itemSchema = new mongoose.Schema({
//     id : Number,
//     name : String,
//     price : Number,
//     img : String,
//     description : String
// });

// module.exports = itemSchema;


const itemSchema = new mongoose.Schema({
  id: Number,
  name: String,
  price: Number,
  img: String,
  description: String
});

module.exports = itemSchema;
//module.exports = mongoose.model("VegItems", itemSchema);