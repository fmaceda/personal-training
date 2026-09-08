import ValidationError from "../errors/ValidationError.js";

function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(new ValidationError(result.error.issues));
    }
    req.body = result.data; // parsed/coerced/defaulted data replaces the raw body
    next();
  };
}
export default validateBody;
