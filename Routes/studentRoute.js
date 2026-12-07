import express from "express";
import { createStudent, deleteStudent, getStudent, updateStudent } from "../Controller/studentController.js";

const Router = express.Router();

Router.post("/create-student", createStudent);
Router.delete("/delete-student", deleteStudent);
Router.get("/get-student", getStudent);
Router.put("/update-student", updateStudent);

export default Router;