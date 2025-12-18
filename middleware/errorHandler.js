const handleError = (error, operation) => {
  console.error(`${operation} error:`, error);
  
  if (process.env.NODE_ENV === 'production') {
    return "Internal server error";
  } else {
    return error.message;
  }
};

module.exports = { handleError };