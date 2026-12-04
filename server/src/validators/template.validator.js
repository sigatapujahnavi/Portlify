import { z } from 'zod';

const templateFields = {
  key: z.string().trim().min(2).max(100)
    .regex(/^[a-z0-9-]+$/),

  name: z.string().trim().min(2).max(100),

  description: z.string().trim().max(1000).nullable().optional(),

  category: z.string().trim().min(2).max(100),

  experience_levels: z.array(
    z.string().trim().min(2).max(50)
  ).min(1),

  preview_image_url: z.string().url().nullable().optional(),

  component_key: z.enum(['modern', 'minimal', 'creative']),

  is_active: z.boolean().optional(),

  display_order: z.number().int().min(0).optional(),
};

export const createTemplateSchema = z.object(templateFields);

const { key, ...updatableTemplateFields } = templateFields;

export const updateTemplateSchema = z.object(
  updatableTemplateFields
).partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'At least one field must be provided' }
);