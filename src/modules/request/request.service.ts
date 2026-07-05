import {
  UserFriendRepository,
  userFriendRepository,
} from "./../../DB/models/user-friend/user-friend.repository";
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
  UnAuthorizedException,
} from "../../common";
import { RequestRepository } from "./../../DB/models/request/request.repository";
import { Types } from "mongoose";

class RequestService {
  constructor(
    private readonly requestRepository: RequestRepository,
    private readonly userFriendRepository: UserFriendRepository,
  ) {}
  /**
   * @param senderId >> from token
   * @param receiverId >> from request.params
   */
  async sendRequest(senderId: Types.ObjectId, receiverId: Types.ObjectId) {
    // check block users >> to-do
    // check user friends
    const userFriendExist = await this.userFriendRepository.getOne({
      $or: [
        { user: senderId, friend: receiverId },
        { user: receiverId, friend: senderId },
      ],
    });
    if (userFriendExist)
      throw new BadRequestException("you are already friends");
    // check sender send request or receiver send request
    if (senderId.toString() == receiverId.toString()) {
      throw new BadRequestException("you can't send request to yourself ");
    }

    const requestExist = await this.requestRepository.getOne({
      $or: [
        { sender: senderId, receiver: receiverId },
        { sender: receiverId, receiver: senderId },
      ],
    });
    if (requestExist) throw new ConflictException("you already send request");
    // if no >> create request
    return await this.requestRepository.create({
      sender: senderId,
      receiver: receiverId,
    });
  }
  /**
   * @param userId >> from token
   * @param id >> requestId
   */

  async acceptRequest(userId: Types.ObjectId, id: Types.ObjectId) {
    // check request existence
    const requestExist = await this.requestRepository.getOne({ _id: id });
    if (!requestExist) throw new NotFoundException("request not found");
    // if yes , check receiver can accept request
    if (!requestExist.receiver.equals(userId))
      throw new UnAuthorizedException("you are not allowed to accept request");
    // delete request from requests table
    await this.requestRepository.deleteOne({ _id: id });
    // create user-friend
    await this.userFriendRepository.create({
      user: userId, // receiver
      friend: requestExist.sender,
    });
  }
  /**
   *
   * @param userId >> from token
   * @param id >> requestId
   */
  async declineRequest(userId: Types.ObjectId, id: Types.ObjectId) {
    // check request exist
    const requestExist = await this.requestRepository.getOne({ _id: id });
    if (!requestExist) throw new NotFoundException("request not found");
    // if yes >> sender or receiver
    if (
      !userId.equals(requestExist.sender) &&
      !userId.equals(requestExist.receiver)
    )
      throw new UnAuthorizedException(
        "you are not allowed to decline or cancel request",
      );
    // delete from requests table
    await this.requestRepository.deleteOne({ _id: id });
  }

  async declineRequest2(userId: Types.ObjectId, id: Types.ObjectId) {
    // 1 query to DB
    const { deletedCount } = await this.requestRepository.deleteOne({
      _id: id,
      $or: [{ sender: userId }, { receiver: userId }],
    });
    if (deletedCount == 0)
      throw new BadRequestException(
        "request not found or you are not allowed to decline or cancel request ",
      );
  }

  /**
   *
   * @param userId >> from token
   * @param friendId
   */

  async removeFriend(userId: Types.ObjectId, friendId: Types.ObjectId) {
    // check user-friendExist
    if (userId.equals(friendId))
      throw new BadRequestException("you are not allowed to remove yourself");
    const { deletedCount } = await this.userFriendRepository.deleteOne({
      $or: [
        { user: userId, friend: friendId },
        { user: friendId, friend: userId },
      ],
    });

    if (deletedCount == 0) throw new NotFoundException("you are not friends");
    // check user or friend can remove
    // if yes >> delete from user-friend table
  }
}

export default new RequestService(
  new RequestRepository(),
  new UserFriendRepository(),
);
