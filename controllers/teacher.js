import teacherService from '../services/teacher.js';
import Response from '../utils/response.js';

const teacherController = {
  getAll: async (req, res) => {
    try {
      const teachers = await teacherService.getAll();
      return Response(res, 200, true, 'All Data Gets Successfully !', teachers);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },
  getById: async (req, res) => {
    try {
      const teacher = await teacherService.getById(req.params.id);

      if (!teacher) {
        return Response(res, 404, false, 'Teacher not found!');
      }

      return Response(res, 200, true, 'Teacher fetched successfully!', teacher);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  create: async (req, res) => {
    try {
      const teacher = await teacherService.create(req.body);

      return Response(res, 201, true, 'Teacher created successfully!', teacher);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  update: async (req, res) => {
    try {
      const teacher = await teacherService.update(req.params.id, req.body);

      if (!teacher) {
        return Response(res, 404, false, 'Teacher not found!');
      }

      return Response(res, 200, true, 'Teacher updated successfully!', teacher);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  delete: async (req, res) => {
    try {
      const teacher = await teacherService.delete(req.params.id);

      if (!teacher) {
        return Response(res, 404, false, 'Teacher not found!');
      }

      return Response(res, 200, true, 'Teacher deleted successfully!', teacher);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },
};

export default teacherController;
