"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const comment_repository_1 = require("./../../DB/models/comment/comment.repository");
const post_repository_1 = require("./../../DB/models/post/post.repository");
const common_1 = require("../../common");
class CommentService {
    postRepository;
    commentRepository;
    constructor(postRepository, commentRepository) {
        this.postRepository = postRepository;
        this.commentRepository = commentRepository;
    }
    async create(createCommentDTO, params, userId) {
        // check post existence
        if (params.postId) {
            const postExistence = await this.postRepository.getOne({
                _id: params.postId,
            });
            if (!postExistence)
                throw new common_1.NotFoundException("post not found ");
        }
        let parentCommentExist;
        if (params.parentId) {
            parentCommentExist = await this.commentRepository.getOne({
                _id: params.parentId,
            });
            if (!parentCommentExist) {
                throw new common_1.NotFoundException("parent comment not found ");
            }
        }
        // if parentId >> reply >> check parent comment existence
        return await this.commentRepository.create({
            ...createCommentDTO,
            ...params,
            userId,
            postId: params.postId || parentCommentExist?.postId,
        });
    }
    async getAll(params) {
        const comments = await this.commentRepository.getAll({
            postId: params.postId,
            parentId: params.parentId,
        });
        if (!comments)
            throw new common_1.NotFoundException("no comments");
        return comments;
    }
    async deleteComment(id, userId) {
        // delete comment existence
        const commentExist = await this.commentRepository.getOne({ _id: id }, {}, { populate: [{ path: "postId" }] });
        // comment author >> comment.userId || post author >> post.userId
        if (!commentExist)
            throw new common_1.NotFoundException("comment not found ");
        let commentAuthor = commentExist.userId.toString();
        const postAuthor = commentExist.postId[0]?.userId.toString();
        if (userId.toString() != postAuthor && userId.toString() != commentAuthor)
            throw new common_1.UnAuthorizedException("you are not authorized to delete this comment");
        return await this.commentRepository.deleteOne({ _id: id });
        // mongoose middleware
        // document method >> query method
    }
    async getComment(commentId) {
        return await this.commentRepository.getOne({ _id: commentId }, {}, {
            populate: [
                { path: "userId" },
                { path: "postId", populate: [{ path: "userId" }] },
            ],
        });
    }
}
exports.default = new CommentService(new post_repository_1.PostRepository(), new comment_repository_1.CommentRepository());
