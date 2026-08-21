import express from 'express';
import CourseController from '../controllers/course.js';

import validate from '../middleware/validation.js';

import { createCourseSchema } from '../validations/courseValidation.js';

const router = express.Router();

router.get('/', CourseController.getAll);

// router.get('/details', CourseController.getWithTeacher);

router.get('/:id', CourseController.getById);

router.post('/', validate(createCourseSchema), CourseController.create);

router.put('/:id', validate(createCourseSchema), CourseController.update);

router.delete('/:id', CourseController.delete);

export default router;
