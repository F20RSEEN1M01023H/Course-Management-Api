import Joi from 'joi';

export const createStudentSchema = Joi.object({
  name: Joi.string().trim().min(3).max(50).required(),

  email: Joi.string().email().required(),

  phone: Joi.string().min(10).max(15).required(),

  is_active: Joi.boolean(),

  courses: Joi.array().items(Joi.string().hex().length(24)),
});
