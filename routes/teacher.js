import express from 'express';
import teacherController from '../controllers/teacher.js';
import validate from '../middleware/validation.js';
import { createTeacherSchema } from '../validations/teacherValidation.js';

const router = express.Router();

router.get('/', teacherController.getAll);

router.get('/:id', teacherController.getById);

router.post('/', validate(createTeacherSchema), teacherController.create);

router.put('/:id', validate(createTeacherSchema), teacherController.update);

router.delete('/:id', teacherController.delete);

export default router;
