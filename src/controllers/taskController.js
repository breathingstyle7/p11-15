const taskService = require("../services/taskService")
const { taskSchema } = require("../validators/taskValidator")

exports.createTask = async (req, res) => {
 const data = taskSchema.parse(req.body)
 const task = await taskService.createTask(data)
 res.status(201).json(task)
}

exports.getTasks = async (req, res) => {
 const tasks = await taskService.getTasks(req.query)
 res.json(tasks)
}

exports.getTask = async (req, res) => {
 const task = await taskService.getTask(req.params.id)
 res.json(task)
}

exports.updateTask = async (req, res) => {
 const task = await taskService.updateTask(req.params.id, req.body)
 res.json(task)
}

exports.deleteTask = async (req, res) => {
 await taskService.deleteTask(req.params.id)
 res.json({ message: "Deleted" })
}

exports.uploadAttachments = async (req, res) => {

 const { PrismaClient } = require("@prisma/client")
 const prisma = new PrismaClient()

 const taskId = Number(req.params.id)

 const files = req.files

 const attachments = []

 for (const file of files) {

  const attachment = await prisma.attachment.create({
   data: {
    filename: file.originalname,
    path: file.path,
    mimetype: file.mimetype,
    size: file.size,
    taskId: taskId
   }
  })

  attachments.push(attachment)
 }

 res.json(attachments)

}

exports.getAttachments = async (req, res) => {

 const { PrismaClient } = require("@prisma/client")
 const prisma = new PrismaClient()

 const taskId = Number(req.params.id)

 const files = await prisma.attachment.findMany({
  where: { taskId }
 })

 res.json(files)

}