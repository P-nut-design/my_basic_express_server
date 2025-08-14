import Product from "../models/User.js"

const productService = {
  getAllproducts: async () => {
    return await Product.find();
  },
  getUserById: async (id) => {
    return await Product.findById(id); 
  },
  create: async(name, age, phone) => {
    return await Product.create({
      name, price, is_deleted
    })
  }
}

export default productService