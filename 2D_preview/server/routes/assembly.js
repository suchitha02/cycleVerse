const express = require("express");
const router = express.Router();
const assemblyController = require("../controllers/assemblyController");

// @route   POST /api/assembly
// @desc    Create new assembly
router.post("/", assemblyController.createAssembly);

// @route   GET /api/assembly/:id
// @desc    Get assembly details
router.get("/:id", assemblyController.getAssemblyById);

// @route   PUT /api/assembly/:id
// @desc    Update assembly
router.put("/:id", assemblyController.updateAssembly);

// @route   DELETE /api/assembly/:id
// @desc    Delete assembly
router.delete("/:id", assemblyController.deleteAssembly);

// @route   POST /api/assembly/:id/parts
// @desc    Add part to assembly
router.post("/:id/parts", assemblyController.addPartToAssembly);

// @route   DELETE /api/assembly/:id/parts/:partId
// @desc    Remove part from assembly
router.delete("/:id/parts/:partId", assemblyController.removePartFromAssembly);

// @route   PUT /api/assembly/:id/parts/:partId/position
// @desc    Update part position in assembly
router.put(
  "/:id/parts/:partId/position",
  assemblyController.updatePartPosition
);

// @route   POST /api/assembly/:id/clone
// @desc    Clone assembly
router.post("/:id/clone", assemblyController.cloneAssembly);

// @route   GET /api/assembly
// @desc    Get all assemblies with filtering and pagination
router.get("/", assemblyController.getAllAssemblies);

module.exports = router;
