import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const userSignup = async (req, res) => {
  try {
    const user = req.body;
    console.log("user details", user);

    const existingUser = await User.findOne({ email: user.email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already exist" });
    }

    const hashPassword = await bcrypt.hash(user.password, 10);

    const newUser = new User({
      name: user.name,
      email: user.email,
      password: hashPassword,
    });

    newUser.save(
      {
        name: user.name,
        email: user.email,
      },
      process.env.SECRETKEY
    );

    return res.status(200).json({ message: "signup successfull...👌👌" });
  } catch (error) {
    console.log("error in signup", error);
    return res.status(400).json({ message: "Some error occurs while signup" });
  }
};

export const userLogin = async (req, res) => {
  try {
    const user = req.body;

    const findUser = await User.findOne({ email: user.email });

    if (!findUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const passwordCheck = await bcrypt.compare(
      user.password,
      findUser.password
    );

    console.log("password check", passwordCheck);

    if (passwordCheck) {
      //  console.log(passwordCheck)
      jwt.sign(
        user,
        process.env.SECRETKEY,
        { expiresIn: "1h" },
        (err, token) => {
          if (err) {
            return res.status(400).json({ message: `Error in generating token, ${err}` });
          }

          return res
            .status(200)
            .json({ message: "signin successfull", token: token, UserID: findUser._id });
        }
      );
    }
  } catch (error) {
    console.log("Error in login");
    return res.status(400).json({ message: "Error in Login" });
  }
};


export const getUserInfo = async (req, res) => {
  try{
    const id = req.params.id;
    const user = await User.findById(id);
    console.log("user id: ", id);
    if( !user ) {
      return res.status(404).json({message: "user not found"});
    }
  
    return res.status(200).json({username: `${user.name}`});
  }
  catch(err) {
    return res.status(400).json({message: "Some error occurs while fetching the user information"})
  }
}