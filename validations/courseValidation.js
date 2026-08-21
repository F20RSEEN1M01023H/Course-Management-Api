import Joi from 'joi';

export const createCourseSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),

  description: Joi.string().min(10).max(500).required(),

  price: Joi.number().min(0).required(),

  teacher: Joi.string().hex().length(24).required(),

  is_active: Joi.boolean(),
});
