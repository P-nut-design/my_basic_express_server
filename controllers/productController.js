import userService from "../services/userService.js"

const productController = {
  getAllUsers: async (req, res) => {
    const products = await productService.getAllproducts()
    res.status(200).json(users)
  },
  getUserById: async (req, res) => {
    const id = req.params.id
    const user = await userService.getUserById(id)
    if(!user){
      res.status(404).json({
        message: "not found"
      })
    }
    res.status(200).json(user)
  },
  create: async (req, res) => {
    const { name, age, phone } = req.body
    const user = await userService.create(name, age, phone)
    res.status(201).json(user)
  }
}

export default userController