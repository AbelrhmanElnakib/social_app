import z from "zod";
import { BadRequestException, SYS_REACTION } from "../../common";
import { Types } from "mongoose";

// DTO >> data transfer object
export interface CreatePostDTO {
  // userId will be extracted from token
  title: string;
  content?: string;
  attachment?: string[];
}

export const createPostSchema = z
  .object({
    content: z.string().optional(),
    attachment: z.array(z.string()).optional(),
  })
  .refine((data) => {
    const { attachment, content } = data;
    if (!content && (!attachment || attachment?.length == 0)) {
      throw new BadRequestException("content or attachments must be provided");
    }
    return true;
  });

export interface AddReactionDTO {
  postId: Types.ObjectId;
  reaction: SYS_REACTION;
}

export interface UpdatePostDTO {
  title: string;
  content: string;
  attachments:string[];
  
}
