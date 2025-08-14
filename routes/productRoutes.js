import productController from "../controllers/productController.js"
import testMiddleware from "../middlewares/testMiddleware.js" 

const useProductRoute = async (router) => {
  router.get('/product', testMiddleware('admin'), userController.getAllUsers)
  router.get('/product/:id', testMiddleware(), userController.getUserById)
  router.post('/product', testMiddleware(), userController.create)
  router.put('/product', user)
  router.delete('/product')

}

export default useUserRoute