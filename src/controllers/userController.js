const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient()

exports.createUser = async (req, res) => {

 const { name, email } = req.body

 const user = await prisma.user.create({
  data: {
   name,
   email
  }
 })

 res.status(201).json(user)

}