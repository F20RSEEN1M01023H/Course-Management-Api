import CourseService from '../services/course.js';
import Response from '../utils/response.js';

const CourseController = {
  getAll: async (req, res) => {
    try {
      const courses = await CourseService.getAll();

      return Response(res, 200, true, 'Courses fetched successfully!', courses);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  getById: async (req, res) => {
    try {
      const course = await CourseService.getById(req.params.id);

      if (!course) {
        return Response(res, 404, false, 'Course not found!');
      }

      return Response(res, 200, true, 'Course fetched successfully!', course);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  create: async (req, res) => {
    try {
      const course = await CourseService.create(req.body);

      return Response(res, 201, true, 'Course created successfully!', course);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  update: async (req, res) => {
    try {
      const course = await CourseService.update(req.params.id, req.body);

      if (!course) {
        return Response(res, 404, false, 'Course not found!');
      }

      return Response(res, 200, true, 'Course updated successfully!', course);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  delete: async (req, res) => {
    try {
      const course = await CourseService.delete(req.params.id);

      if (!course) {
        return Response(res, 404, false, 'Course not found!');
      }

      return Response(res, 200, true, 'Course deleted successfully!', course);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  getWithTeacher: async (req, res) => {
    try {
      const courses = await CourseService.getWithTeacher();

      return Response(res, 200, true, 'Courses with teachers fetched successfully!', courses);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },
};

export default CourseController;
