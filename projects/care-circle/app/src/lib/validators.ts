import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const signupSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const createCircleSchema = z.object({
  name: z.string().min(1, 'Please enter a name').max(100),
})

export const addMedicationSchema = z.object({
  name: z.string().min(1, 'Medication name is required').max(100),
  dosage: z.string().min(1, 'Dosage is required').max(50),
  frequency: z.string().min(1, 'Frequency is required').max(100),
  time_of_day: z.array(z.enum(['morning', 'afternoon', 'evening', 'bedtime'])).min(1, 'Select at least one time'),
  notes: z.string().max(500).optional(),
})

export const addNoteSchema = z.object({
  content: z.string().min(1, 'Note cannot be empty').max(2000),
})

export const addAppointmentSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  date_time: z.string().min(1, 'Date and time are required'),
  location: z.string().max(200).optional(),
  notes: z.string().max(500).optional(),
})

export const addTaskSchema = z.object({
  title: z.string().min(1, 'Task title is required').max(200),
  description: z.string().max(500).optional(),
  due_date: z.string().optional(),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
export type CreateCircleFormData = z.infer<typeof createCircleSchema>
export type AddMedicationFormData = z.infer<typeof addMedicationSchema>
export type AddNoteFormData = z.infer<typeof addNoteSchema>
export type AddAppointmentFormData = z.infer<typeof addAppointmentSchema>
export type AddTaskFormData = z.infer<typeof addTaskSchema>
