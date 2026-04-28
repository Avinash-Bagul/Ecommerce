import User from "../../models/UserModel.js";

const getProfileService = async (id) => {
    console.log(id);
    
    const user = await User.findById(id);
    console.log(user);

    if(!user){
        throw new Error("USER_NOT_FOUND");
    }

    return user;
}

export default getProfileService;