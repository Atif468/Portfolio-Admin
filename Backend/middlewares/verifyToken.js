import jwt from "jsonwebtoken";

const verifyToken = async (req, res, next) => {
  try {
    const headers = req.headers["authorization"];

    console.log("request: ", req);
    console.log("headers: ", headers);
    if (!headers) {
      return res.status(401).json({ message: "No token provided" });
    }

    const bearer = headers.split(" ");
    const token = bearer[1];

    if (!token) {
      return res.status(400).json({ message: "No token provided" });
    }

    jwt.verify(token, process.env.SECRETKEY, (err) => {
      if (err) {
        return res.status(403).json({ message: "Token not valid" });
      }

      next();
    });
  } catch (err) {
    res.status(403).json({ message: "Token not valid" });
  }
};


export default verifyToken;