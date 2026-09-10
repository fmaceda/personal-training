class NotFoundError extends Error {
  constructor(resource = "Resource") {
    super(`${resource} not found`);
    this.name = "NotFoundError";
    this.statusCode = 404;
    this.resource = resource;
  }
}
export default NotFoundError;