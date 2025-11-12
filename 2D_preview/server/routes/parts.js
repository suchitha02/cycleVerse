const express = require("express");
const router = express.Router();
const partsController = require("../controllers/partsController");

// @route   GET /api/parts/categories
// @desc    Get all categories
router.get("/categories", partsController.getCategories);

// @route   GET /api/parts/category/:categoryId
// @desc    Get parts by category
router.get("/category/:categoryId", partsController.getPartsByCategory);

// @route   POST /api/parts
// @desc    Create a new part
router.post("/", partsController.createPart);

// @route   GET /api/parts/:id
// @desc    Get specific part details
router.get("/:id", partsController.getPartById);

// @route   PUT /api/parts/:id
// @desc    Update a part
router.put("/:id", partsController.updatePart);

// @route   DELETE /api/parts/:id
// @desc    Delete a part (soft delete by setting isActive to false)
router.delete("/:id", partsController.deletePart);

// @route   POST /api/parts/:id/restore
// @desc    Restore a soft-deleted part
router.post("/:id/restore", partsController.restorePart);

// @route   GET /api/parts/frames/subfolders
// @desc    Get frame subfolders
router.get("/frames/subfolders", partsController.getFrameSubfolders);

// @route   GET /api/parts/frames/:frameType
// @desc    Get frames by type
router.get("/frames/:frameType", partsController.getFramesByType);

// @route   GET /api/parts
// @desc    Get all parts with optional filtering
router.get("/", partsController.getAllParts);

module.exports = router;
