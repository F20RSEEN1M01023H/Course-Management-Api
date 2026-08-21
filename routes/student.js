import express from 'express';

import StudentController from '../controllers/student.js';

import validate from '../middleware/validation.js';

import { createStudentSchema } from '../validations/studentValidation.js';

const router = express.Router();

router.get('/', StudentController.getAll);

// router.get('/details', StudentController.getWithCourses);

router.get('/:id', StudentController.getById);

router.post('/', validate(createStudentSchema), StudentController.create);

router.put('/:id', validate(createStudentSchema), StudentController.update);

router.delete('/:id', StudentController.delete);

export default router;
