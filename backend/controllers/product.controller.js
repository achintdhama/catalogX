import Product from "../models/product.js";
import mongoose from "mongoose";

export const getProducts = async (req,res)=>{
    try {
        const products = await Product.find({});
        res.status(200).json({success: true , data: products});
    } catch (error) {
        console.log("Error in fetching products: ",err.message);
        res.status(500).json({success : false , message: "Server error"});
    }
};

export const createProduct = async (req,res)=>{
    const product = req.body;

    if(!product.name || !product.image || !product.price){
        return res.status(400).json({success : false , message: "Please provide all fields"});
    }

    const newProduct = new Product(product)

    try{
        await newProduct.save();
        res.status(200).json({success: true, data: newProduct});
    }catch(err){
        console.error("Error in Creating Product: ",err.message);
        res.status(500).json({success : false , message: "Server error"});
    }
};

export const updateProduct = async (req,res)=>{
    const {id} = req.params;

    const product = req.body;

    if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({success : false , message: "Invalid product id"});
    }

    try {
       const updatedProduct =  await Product.findByIdAndUpdate(id,product,{new: true});
       res.status(200).json({success: true , data: updatedProduct});
    } catch (err) {
        console.error("Error in Updating Product: ",err.message);
        res.status(500).json({success : false , message: "Server error"});
    }
};

export const deleteProduct = async (req,res)=>{
    const {id} = req.params ;

    if(!mongoose.Types.ObjectId.isValid(id)){
        res.status(404).json({success : false , message: "Invalid product id"});
    }
    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({success: true, message: "Product Deleted"});
    } catch(err){
        console.error("Error in Deleting Product: ",err.message);
        res.status(500).json({success : false , message: "Server Error"});
    }
};

