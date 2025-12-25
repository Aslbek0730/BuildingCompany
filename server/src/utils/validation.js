import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const createAdminSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["admin", "editor"]).optional()
});

export const serviceSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(10),
  features: z.array(z.string()).optional(),
  heroImage: z.string().optional()
});

export const projectSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  category: z.string().min(2),
  location: z.string().optional(),
  year: z.number().optional(),
  summary: z.string().optional(),
  beforeImages: z.array(z.string()).optional(),
  afterImages: z.array(z.string()).optional(),
  servicesUsed: z.array(z.string()).optional()
});

export const blogSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  category: z.string().min(2),
  excerpt: z.string().optional(),
  content: z.string().min(20),
  coverImage: z.string().optional()
});

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(5)
});

export const calculatorSchema = z.object({
  projectType: z.string().min(2),
  size: z.number().min(1),
  materials: z.string().min(2),
  timeline: z.string().min(2),
  customer: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().optional()
  })
});

export const pricingSchema = z.object({
  baseRates: z.object({
    residential: z.number(),
    commercial: z.number(),
    renovation: z.number()
  }),
  materialMultipliers: z.object({
    standard: z.number(),
    premium: z.number(),
    luxury: z.number()
  }),
  timelineMultipliers: z.object({
    flexible: z.number(),
    normal: z.number(),
    urgent: z.number()
  }),
  contingencyPercent: z.number()
});
