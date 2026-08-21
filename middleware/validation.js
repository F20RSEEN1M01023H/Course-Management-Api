const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const errors = error.details.map((detail) => ({
        feild: detail.path.join('.'),
        message: detail.message,
      }));
      return res.status(400).json({
        success: false,
        statusCode: 400,
        message: 'Validation Failed! ',
        errors,
      });
    }
    req.body = value;
    next();
  };
};

export default validate;
