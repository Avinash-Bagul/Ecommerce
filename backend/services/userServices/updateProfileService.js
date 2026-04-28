import User from "../../models/UserModel.js"


const updateProfileService = async (id, data) => {
    const updatedUser = await User.findByIdAndUpdate(id, data, {new: true});
    console.log(updatedUser);

    if(!updatedUser){
        throw new Error("USER_NOT_FOUND");
    }

    return updatedUser;
}

export default updateProfileService;