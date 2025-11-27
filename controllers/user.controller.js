import { 
    createUserService, 
    getAllUsersService, 
    getUserByIdService, 
    updateUserService, 
    deleteUserService 
} from "../models/userModel.js"

const handleResponse = (res, status, message, data = null) => {
    res.status(status).json({
        status,
        message,
        data
    })
}

// Create user
export const createUser = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        const newUser = await createUserService(username, email, password)
        handleResponse(res, 201, "User created successfully", newUser)
    } catch (err) {
        console.error('Error in createUser:', err.message);
        next(err)
    }
}

// Get all users
export const getAllUsers = async (req, res, next) => {
    try {
        const users = await getAllUsersService()
        handleResponse(res, 200, "Users retrieved successfully", users)
    } catch (err) {
        next(err)
    }
}

// Get user by ID
export const getUserById = async (req, res, next) => {
    const { id } = req.params
    try {
        const user = await getUserByIdService(id)
        if (!user) {
            return handleResponse(res, 404, "User not found", null)
        }
        handleResponse(res, 200, "User retrieved successfully", user)
    } catch (err) {
        next(err)
    }
}

// Update user
export const updateUser = async (req, res, next) => {
    const { id } = req.params
    const { username, email } = req.body
    try {
        const updatedUser = await updateUserService(id, username, email)
        if (!updatedUser) {
            return handleResponse(res, 404, "User not found", null)
        }
        handleResponse(res, 200, "User updated successfully", updatedUser)
    } catch (err) {
        next(err)
    }
}

// Delete user
export const deleteUser = async (req, res, next) => {
    const { id } = req.params
    try {
        const deletedUser = await deleteUserService(id)
        if (!deletedUser) {
            return handleResponse(res, 404, "User not found", null)
        }
        handleResponse(res, 200, "User deleted successfully", deletedUser)
    } catch (err) {
        next(err)
    }
}