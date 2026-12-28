import { z } from "zod";

export const registerSchema = z
  .object({
    fullName: z
      .string({ required_error: "Full name is required" })
      .trim()
      .min(4, "Full name must be at least 4 characters"),
    email: z
      .string({ required_error: "Email is required" })
      .trim()
      .email("Please enter a valid email address")
      .toLowerCase(),
    password: z
      .string({ required_error: "Password is required" })
      .min(8, "Password must be at least 8 characters")
      .max(72, "Password cannot exceed 72 characters"),
    confirmPassword: z.string().optional(),
    department: z
      .string({ required_error: "Department is required" })
      .trim()
      .min(2, "Department is required"),
    phoneNumber: z
      .string({ required_error: "Phone number is required" })
      .trim()
      .min(10, "Please enter a valid phone number")
      .max(11, "Phone number is too long"),
    skillLevel: z.enum(["Rookie", "Intermediate", "Expert"], {
      errorMap: () => ({
        message: "Skill level must be rookie, Intermediate, or expert",
      }),
    }),
  })
  .refine(
    (data) => !data.confirmPassword || data.password === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    },
  );

export const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email("Please enter a valid email address")
    .toLowerCase(),
  password: z
    .string({ required_error: "Password is required" })
    .min(1, "Password is required"),
});
