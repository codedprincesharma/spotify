import {body, validationResult} from "express-validator";


function validateRequest(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {

        return res.status(400).json({ errors: errors.array() });
    }
    next();
}



export const registerValidationRules = () => { 
    return [
        body('email').isEmail().withMessage('Invalid email address'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
        body('fullName.firstName').notEmpty().withMessage('First name is required'),      
        body('fullName.lastName').notEmpty().withMessage('Last name is required'),
        body('role').isIn(['user', 'artist']).withMessage('Role must be either user or artist'),
        validationResult
    ];
}



