import express from "express";
import { createItem, getItem, updateItem, deleteItem} from "../Controller/ecommerceController.js";

const Router = express.Router();

Router.post("/create-Item", createItem);
Router.get("/get-Item", getItem);
Router.put("/put-Item", updateItem)
Router.delete("/delete-Item", deleteItem)

export default Router;