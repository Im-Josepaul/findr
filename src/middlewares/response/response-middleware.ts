export interface SuccessResponse<T> {
  data: T;
  message: string;
  statusCode: number;
}

export const success = <T>(
  data: T,
  message = 'Request completed successfully',
  statusCode = 200,
): SuccessResponse<T> => ({
  message,
  data,
  statusCode,
});
