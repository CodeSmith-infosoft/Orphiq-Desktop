// loggerMiddleware.js
export const loggerMiddleware = (store) => (next) => (action) => {
  // console.log("🔹 Dispatched Action:", action.type, action);
  return next(action);
};
