import { Category } from "../../models/vendor/category.model.js";
import {
  deleteFromCloudinary,
  uploadToCloudinary,
} from "../../utils/cloudinary.js";
import fs from "fs";
export const getAllCategories = async (req, res) => {
  const categories = await Category.find().sort({ createdAt: -1 });
  if (!categories) {
    return res.status(404).json({ message: "No categories found" });
  }
  res.status(200).json({ data: categories });
};

export const getSingleCategory = async (req, res) => {
  const { id } = req.params;
  const category = await Category.findById(id);
  if (!category) {
    return res.status(404).json({ message: "No category found" });
  }
  res.status(200).json({ data: category });
};

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);
    if (!name) {
      return res.status(400).json({ message: "Category name is required" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Category image is required" });
    }
    const cloud = await uploadToCloudinary(req.file.path);
    const newCategory = new Category({
      name,
      image: cloud.secure_url,
      imageId: cloud.public_id,
      localPath: req.file.path,
    });
    const category = await newCategory.save();
    res
      .status(201)
      .json({ data: category, message: "Category created successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ message: "No category found" });
    }
    if (!name) {
      return res.status(400).json({ message: "Category name is required" });
    }
    if (!req.file) {
      category.name = name || category.name;
      const updatedCategory = await category.save();
      return res.status(200).json({
        data: updatedCategory,
        message: "Category updated successfully",
      });
    }
    const localFilePath = req.file.path;
    const cloud = await uploadToCloudinary(localFilePath);
    if (category.imageId) {
      await deleteFromCloudinary(category.imageId);
    }
    category.name = name || category.name;
    category.image = cloud.secure_url;
    category.imageId = cloud.public_id;
    category.localPath = req.file.path;
    await category.save();
    res
      .status(200)
      .json({ data: category, message: "Category updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ message: "No category found" });
    }
    if (category.imageId) {
      await deleteFromCloudinary(category.imageId);
    }
    if (category.localPath && fs.existsSync(category.localPath)) {
      fs.unlinkSync(category.localPath);
    }
    await Category.findByIdAndDelete(id);
    res.status(200).json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
