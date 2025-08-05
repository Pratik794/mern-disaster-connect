module.exports = (schema) => (req, res, next) => {
  try {
    const validatedData = schema.validate(req.body);
    if (validatedData.error) {
      return res
        .status(400)
        .json({
          error: "Validation error",
          details: validatedData.error.details,
        });
    }
    req.body = validatedData.value;
    next();
  } catch (error) {
    next(error);
  }
};
