Before I write any of that — narrate the design, same as Week 2's checkpoint:

1. Routes — what are the paths/verbs for create, list-all, update, delete?
2. Status codes — what does each meaningful outcome return (success and failure)?
3. Validation — what does taskSchema need to check, and where does it plug into the chain?
4. Auth guard order — this spec has no public browsing at all (unlike Week 2's events). Where does authenticateToken sit relative to checkOwnership on each route, and does every route need it now?
5. Error types — same four error classes as Week 2, or is anything different here

---

For the tasks I need full CRUD
- GET /tasks - get a list of all tasks
    - 200 on success
    - 401 if not authenticated
- GET /tasks/:id - get a task by id (not required but suggested to have the full CRUD)
    - 200 on success
    - 401 if not authenticated
    - 404 if not found
- POST /tasks - create a task
    - 201 on created
    - 401 if not authenticated
    - 422 on invalid body
- PUT /tasks/:id - update a task by id
    - 200 on updated
    - 401 if not authenticated
    - 403 if the user trying to update the task is not the owner
    - 404 if not found
    - 422 on invalid body
- DELETE /tasks/:id - delete a task by id
    - 204 on deleted but returning no content
    - 401 if not authenticated
    - 403 if the user trying to update the task is not the owner
    - 404 if not found
For auth I need only one endpoint:
- POST /login
    - 200 if success
    - 401 if invalid credentials
    - 429 if above of rate limiter threshold

taskSchema needs to check the following:
- title is string, limited size (50) and required
- description is string, and limited size (500). It's optional
- status is string, and one of the following: todo, in-progress, done. It can be defaulted to todo.

this schema would need to go as the final middleware, let's say after it was checked the json is valid, the user is authenticated and in case of put, after it was confirmed the authenticated user is the same as the task owner.

authenticateToken should sit as the first think to check in the middleware chain (we can still have express.json() and helmet() before this, but set globally). Related to checkOwnership, it should first validate the user is authenticated before it checks a user belongs a task. authenticateToken is required in all endpoints for tasks (we can probably skip it for a POST /login endpoint)

I would use the same error types as week 2 as listed above in my endpoints list