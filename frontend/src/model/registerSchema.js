import React from "react";
import { z } from "zod";


const registerSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  mobile: z
    .string()
    .regex(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  role: z.enum(["user", "delivery", "owner"]).default("user"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default registerSchema;