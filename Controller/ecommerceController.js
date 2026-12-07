import {Item} from "../Model/ecommerce.js";

//create a new Item
export const createItem = async (req, res) => {
    try {
        const { name, price, description, category } = req.body;
        const newItem = await Item.create({ name, price, description, category });
        console.log("Items created:", newItem);
        res.status(201)
        .json({
            message: "Items Created Successfully",
            Item: newItem
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//get a Item by ID
export const getItem = async (req, res) => {
    try {
        const Item = await Item.findById(req.params.id);
        if (!Item) {
            return res.status(404).json({ message: "Item not found" });
        }
        res.status(200).json({
            message: "Item retrieved successfully",
            Item
        });     
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//UPDATE A Item BY ID

export const updateItem = async (req, res) => {
    const {id, name, price, description, category} = req.body;

    try{
        const Item = await Item.findByIdAndUpdate(id,{name, price, description, category}, { new: true})

        if (!Item){
            return res.status(404).json({message: "Item Not Found"});

        };
        res.status(200).json({
            message: "Items Updated Successfully",
            Item
        });
    }
        catch (error){
            res.status(400).json({message: error.message });
        }
    };

    // Delete A Item By Id
    export const deleteItem = async (req, res) => {
        const { id } = req.body;

        try{
            const Item = await Item.findByIdAndDelete(id);

            if (!Item) {
                return res.status(404).json({ message: "Item not Found"});

            }
            res.status(200).json({
                message: "Item Executed Successfully",
                Item
            });
        } catch (error) {
            res.status(500).json({ message: error.message});
        };
    };

