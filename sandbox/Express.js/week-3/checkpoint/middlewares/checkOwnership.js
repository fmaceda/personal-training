import ForbiddenError from "../errors/ForbiddenError.js";
import NotFoundError from "../errors/NotFoundError.js";

function checkOwnership(store, resourceName) {
  return (req, res, next) => {
    const { id } = req.params;
    const item = store.getById(id);
    if (!item) {
      return next(new NotFoundError(resourceName));
    }
    if (item.createdBy !== req.user.email) {
      return next(
        new ForbiddenError(`You do not have permission to modify this item.`),
      );
    }
    next();
  };
}

export default checkOwnership;
