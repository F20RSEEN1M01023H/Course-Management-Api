import Course from '../models/course.js';

const CourseService = {
  getAll: async () => {
    return await Course.find().populate('teacher');
  },

  getById: async (id) => {
    return await Course.findById(id).populate('teacher');
  },

  create: async (data) => {
    return await Course.create(data);
  },

  update: async (id, data) => {
    return await Course.findByIdAndUpdate(id, data);
  },

  delete: async (id) => {
    return await Course.findByIdAndDelete(id);
  },

  //   getWithTeacher: async () => {},
};

export default CourseService;
