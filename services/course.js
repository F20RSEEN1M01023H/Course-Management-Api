import Course from '../models/course.js';

const CourseService = {
  getAll: async () => {
    return await Course.find().populate('teacher').select('-__v');
  },

  getById: async (id) => {
    return await Course.findById(id).populate('teacher').select('-__v');
  },

  create: async (data) => {
    return await Course.create(data).select('-__v');
  },

  update: async (id, data) => {
    return await Course.findByIdAndUpdate(id, data).select('-__v');
  },

  delete: async (id) => {
    return await Course.findByIdAndDelete(id).select('-__v');
  },

  //   getWithTeacher: async () => {},
};

export default CourseService;
