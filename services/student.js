import Student from '../models/student.js';

const StudentService = {
  getAll: async () => {
    return await Student.find()
      .populate({
        path: 'courses',
        populate: {
          path: 'teacher',
        },
      })
      .select('-__v');
  },

  getById: async (id) => {
    return await Student.findById(id)
      .populate({
        path: 'courses',
        populate: {
          path: 'teacher',
        },
      })
      .select('-__v');
  },

  create: async (data) => {
    return await Student.create(data).select('-__v');
  },

  update: async (id, data) => {
    return await Student.findByIdAndUpdate(
      id,
      data,
      //    {
      //   new: true,
      //   runValidators: true,
      // }
    ).select('-__v');
  },

  delete: async (id) => {
    return await Student.findByIdAndDelete(id).select('-__v');
  },

  //   getWithCourses: async () => {},
};

export default StudentService;
