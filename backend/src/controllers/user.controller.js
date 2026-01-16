
const getUserDetails = async(req,res)=>{
    try {
        const user = req.user;
        if(!user){
            return res.status(404).json({success:false, message:"User not found"});
        }
        return res.status(200).json({success:true, user});
    } catch (error) {
        return res.status(500).json({success:false, message:"Server Error"});
    }
}

const verifyUser = (req, res) => {
  try {
     if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized",
      });
    }
    return res.status(200).json({
      success: true,
      user: req.user, // { _id, role }
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: "Invalid token",
    });
  }
};

export { getUserDetails, verifyUser };