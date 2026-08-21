import Joi from 'joi';

export const createTeacherSchema = Joi.object({
  name: Joi.string().trim().min(3).max(50).required(),
  email: Joi.string().email().required(),

  phone: Joi.string().min(10).max(15).required(),

  specialization: Joi.string().min(2).max(50).required(),

  is_active: Joi.boolean(),
});
