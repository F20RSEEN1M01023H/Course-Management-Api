import Teacher from '../models/teacher.js';

const teacherService = {
  getAll: async () => {
    return await Teacher.find().select('-__v');
  },
  getById: async (id) => {
    return await Teacher.findById(id).select('-__v');
  },
  create: async (data) => {
    return await Teacher.create(data).select('-__v');
  },
  update: async (id, data) => {
    return await Teacher.findByIdAndUpdate(
      id,
      data,
      //   {
      //   new: true,
      //   runValidators: true,
      // }
    ).select('-__v');
  },
  delete: async (id) => {
    return await Teacher.findByIdAndDelete(id).select('-__v');
  },
};

export default teacherService;
