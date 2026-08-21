import express from 'express';

import teacherRoutes from './teacher.js';
import courseRoutes from './course.js';
import studentRoutes from './student.js';

const router = express.Router();

router.use('/teachers', teacherRoutes);

router.use('/courses', courseRoutes);

router.use('/students', studentRoutes);

export default router;
