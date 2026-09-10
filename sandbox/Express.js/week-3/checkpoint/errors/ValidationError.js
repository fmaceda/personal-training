class ValidationError extends Error {
  constructor(issues) {
    super("Validation failed");
    this.name = "ValidationError";
    this.statusCode = 422;
    this.issues = issues;
  }
}
export default ValidationError;
