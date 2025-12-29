const { z } = require("zod");

exports.signupSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z
    .string()
    .min(1, "Email is required")
    .refine(val => val.includes("@"), {
      message: "Email must contain @"
    })
    .refine(val => val.endsWith("@gmail.com"), {
      message: "Email must end with @gmail.com"
    }),
  password: z.string().min(6, "Password must be at least 6 characters")
});

exports.loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .refine(val => val.includes("@"), {
      message: "Email must contain @"
    })
    .refine(val => val.endsWith("@gmail.com"), {
      message: "Email must end with @gmail.com"
    }),
  password: z.string().min(6, "Password must be at least 6 characters")
});
