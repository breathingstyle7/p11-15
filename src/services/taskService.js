const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient()

exports.createTask = (data) => {
 return prisma.task.create({
  data
 })
}

exports.getTasks = async (query) => {

 const {
  status,
  priority,
  search,
  sort = "createdAt",
  order = "asc",
  page = 1,
  limit = 10
 } = query

 const where = {}

 if (status) where.status = status
 if (priority) where.priority = Number(priority)

 if (search) {
  where.OR = [
   { title: { contains: search } },
   { description: { contains: search } }
  ]
 }

 return prisma.task.findMany({
  where,
  orderBy: {
   [sort]: order
  },
  skip: (page - 1) * limit,
  take: Number(limit)
 })

}

exports.getTask = (id) => {
 return prisma.task.findUnique({
  where: { id: Number(id) }
 })
}

exports.updateTask = (id, data) => {
 return prisma.task.update({
  where: { id: Number(id) },
  data
 })
}

exports.deleteTask = (id) => {
 return prisma.task.delete({
  where: { id: Number(id) }
 })
}