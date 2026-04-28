import updateProfileService from "../../services/userServices/updateProfileService.js";


const updateProfile = async (req, res) => {
    try {
        const updatedUser = await updateProfileService(req.params.id, req.body);
        console.log(updatedUser);
         return res.status(200).json({msg: "User profile Updated", updatedUser});

    } catch (error) {
        if(error.message === "USER_NOT_FOUND"){
            return res.status(404).json({msg: "User not found for update"});
        }
        return res.status(500).json({msg: "Server error"});
    }
}

export default updateProfile;