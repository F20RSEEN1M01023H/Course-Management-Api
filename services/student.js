import Student from '../models/student.js';

const StudentService = {
  getAll: async () => {
    return await Student.find().populate({
      path: 'courses',
      populate: {
        path: 'teacher',
      },
    });
  },

  getById: async (id) => {
    return await Student.findById(id).populate({
      path: 'courses',
      populate: {
        path: 'teacher',
      },
    });
  },

  create: async (data) => {
    return await Student.create(data);
  },

  update: async (id, data) => {
    return await Student.findByIdAndUpdate(
      id,
      data,
      //    {
      //   new: true,
      //   runValidators: true,
      // }
    );
  },

  delete: async (id) => {
    return await Student.findByIdAndDelete(id);
  },

  //   getWithCourses: async () => {},
};

export default StudentService;
