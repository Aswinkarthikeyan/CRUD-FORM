import express from "express";
import { addData, getData, updateData, deleteData } from "./crudController.js";


const crudRoute = express.Router()

crudRoute.post('/addData', addData)
// http://localhost:5000/api/crud/addData

crudRoute.get('/getData', getData)
// http://localhost:5000/api/crud/getData

crudRoute.put('/updateData/:id', updateData)
// http://localhost:5000/api/crud/updateData/:id

crudRoute.delete('/deleteData/:id', deleteData)
// http://localhost:5000/api/crud/deleteData/:id

export default crudRoute