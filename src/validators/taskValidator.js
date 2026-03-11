const { z } = require("zod")

exports.taskSchema = z.object({

 title: z.string().min(1),
 description: z.string().min(1),
 priority: z.number().min(1).max(5),
 userId: z.number()

})