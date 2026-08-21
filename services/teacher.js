import Teacher from '../models/teacher.js';

const teacherService = {
  getAll: async () => {
    return await Teacher.find();
  },
  getById: async (id) => {
    return await Teacher.findById(id);
  },
  create: async (data) => {
    return await Teacher.create(data);
    console.log('Route is working ?');
  },
  update: async (id, data) => {
    return await Teacher.findByIdAndUpdate(
      id,
      data,
      //   {
      //   new: true,
      //   runValidators: true,
      // }
    );
  },
  delete: async (id) => {
    return await Teacher.findByIdAndDelete(id);
  },
};

export default teacherService;
