"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const init_1 = require("../../common/cloud/s3/init");
const user_repository_1 = require("../../DB/models/user/user.repository");
class UserService {
    cloudProvider;
    userRepository;
    constructor(cloudProvider, userRepository) {
        this.cloudProvider = cloudProvider;
        this.userRepository = userRepository;
    }
    async uploadProfilePicture(file, userId) {
        const key = await this.cloudProvider.uploadFile(file, `users/${userId.toString()}`);
        await this.userRepository.updateOne({ _id: userId }, {
            profilePic: key,
        });
        return key;
    }
}
const userService = new UserService(init_1.s3CloudProvider, user_repository_1.userRepository);
exports.default = userService;
