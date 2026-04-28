import getProfileService from "../../services/userServices/getProfileService.js";


const getProfile = async (req, res) => {

    try {
        const userProfile = await getProfileService(req.params.id);
        console.log(userProfile);
        return res.status(200).json({ msg: "Profile fetched successfully", userProfile });

    } catch (error) {

        if (error.message === "USER_NOT_FOUND") {
            return res.status(404).json({ msg: "User not found" })
        }

        return res.status(500).json({ msg: "Server error", error })

    }

}

export default getProfile;