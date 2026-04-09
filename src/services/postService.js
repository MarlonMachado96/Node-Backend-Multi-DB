const Post = require('../models/Post');

class PostService {
  async getAllPosts() {
    return await Post.find();
  }

  async getPostById(id) {
    return await Post.findById(id);
  }

  async createPost(postData) {
    const post = new Post(postData);
    return await post.save();
  }

  async updatePost(id, postData) {
    return await Post.findByIdAndUpdate(id, postData, { new: true });
  }

  async deletePost(id) {
    return await Post.findByIdAndDelete(id);
  }
}

module.exports = new PostService();