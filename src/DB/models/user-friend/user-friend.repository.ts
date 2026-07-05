import { IUserFriend } from "../../../common";
import { AbstractRepository } from "../../abstract.repository";
import { UserReactionRepository } from "../user-reaction/user-reaction.repository";
import { UserFriend } from "./user-friend.model";

export class UserFriendRepository extends AbstractRepository<IUserFriend> {
  constructor() {
    super(UserFriend);
  }
}

export const userFriendRepository = new UserReactionRepository();
