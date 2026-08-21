import StudentService from '../services/student.js';
import Response from '../utils/response.js';

const StudentController = {
  getAll: async (req, res) => {
    try {
      const students = await StudentService.getAll();

      return Response(res, 200, true, 'Students fetched successfully!', students);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  getById: async (req, res) => {
    try {
      const student = await StudentService.getById(req.params.id);

      if (!student) {
        return Response(res, 404, false, 'Student not found!');
      }

      return Response(res, 200, true, 'Student fetched successfully!', student);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  create: async (req, res) => {
    try {
      const student = await StudentService.create(req.body);

      return Response(res, 201, true, 'Student created successfully!', student);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  update: async (req, res) => {
    try {
      const student = await StudentService.update(req.params.id, req.body);

      if (!student) {
        return Response(res, 404, false, 'Student not found!');
      }

      return Response(res, 200, true, 'Student updated successfully!', student);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  delete: async (req, res) => {
    try {
      const student = await StudentService.delete(req.params.id);

      if (!student) {
        return Response(res, 404, false, 'Student not found!');
      }

      return Response(res, 200, true, 'Student deleted successfully!', student);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },

  getWithCourses: async (req, res) => {
    try {
      const students = await StudentService.getWithCourses();

      return Response(res, 200, true, 'Students with courses fetched successfully!', students);
    } catch (error) {
      return Response(res, 500, false, error.message);
    }
  },
};

export default StudentController;
