class apiError extends Error {
  constructor(
    statuscode,
    message = "Something is wrong",
    errors = [],
    stack = ""
  ) {
    ((this.statuscode = statuscode),
      (this.data = null),
      (this.message = message),
      (this.success = false),
      (this.errors = errors));

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { apiError };
