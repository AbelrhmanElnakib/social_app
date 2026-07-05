import { Types } from "mongoose";

export interface IPost {
  userId: Types.ObjectId;
  title: string;
  content?: string;
  attachments?: string[]; // arr of urls
  reactionsCount: number; // calculated failed >> drived >> user reactions >> length
  sharesCount: number;
  commentsCount: number;
}
