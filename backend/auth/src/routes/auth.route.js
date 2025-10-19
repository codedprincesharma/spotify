import express from 'express'
import * as authContrller from '../controller/auth.controller.js'
import * as validationsRules from '../middlewares/validation.middleware.js'

const router = express.Router()


router.post('/register', validationsRules.registerValidationRules, authContrller.registerController)










export default router