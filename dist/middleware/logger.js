export const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`); // log request method & path
    next(); // pass control to controller
};
