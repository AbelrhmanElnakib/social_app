import { Types } from "mongoose";

export interface CreateCommentDTO {
  content?: string;
  attachment?: string;
  mentions?: Types.ObjectId[];
  // userId >> token medatory
  // postId >> params medatory
  // parentId >> params optional
}
