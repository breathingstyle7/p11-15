const express = require("express")
const router = express.Router()

const taskController = require("../controllers/taskController")
const upload = require("../middleware/upload")

router.post("/", taskController.createTask)
router.get("/", taskController.getTasks)
router.get("/:id", taskController.getTask)
router.patch("/:id", taskController.updateTask)
router.delete("/:id", taskController.deleteTask)

router.post("/:id/attachments", upload.array("files", 3), taskController.uploadAttachments)
router.get("/:id/attachments", taskController.getAttachments)

module.exports = router