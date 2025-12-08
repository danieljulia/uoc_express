export const ok = (res, data, message = "OK") => {
  return res.status(200).json({
    success: true,
    data,
    message
  });
};

export const created = (res, data, message = "Creado") => {
  return res.status(201).json({
    success: true,
    data,
    message
  });
};

export const error = (res, status, errorMessage) => {
  return res.status(status).json({
    success: false,
    error: errorMessage
  });
};
