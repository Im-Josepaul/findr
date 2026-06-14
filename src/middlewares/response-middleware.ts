export const success = <T>(
  data: T,
  message = 'Request completed successfully',
  statusCode = 200,
) => {
  return {
    _responseType: 'success',
    data,
    message,
    statusCode,
  };
};

export const fail = <T>(
  message = 'Failed to complete the request',
  statusCode = 400,
) => {
  return {
    _responseType: 'fail',
    message,
    statusCode,
  };
};

