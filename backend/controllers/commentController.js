const Comment = require("../models/Comment");

async function createComment(req, res, next) {
  try {
    const { tmdbId, mediaType, content } = req.body;
    const comment = await Comment.create({
      user: req.user._id,
      tmdbId,
      mediaType,
      content,
    });
    const populated = await comment.populate("user", "username avatar");
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
}

async function getCommentsForTitle(req, res, next) {
  try {
    const { tmdbId, mediaType } = req.params;
    const comments = await Comment.find({ tmdbId, mediaType })
      .populate("user", "username avatar")
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    next(error);
  }
}

async function updateComment(req, res, next) {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Commentaire introuvable." });

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Action non autorisée." });
    }

    comment.content = req.body.content;
    comment.edited = true;
    await comment.save();

    res.json(comment);
  } catch (error) {
    next(error);
  }
}

async function deleteComment(req, res, next) {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Commentaire introuvable." });

    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Action non autorisée." });
    }

    await comment.deleteOne();
    res.json({ message: "Commentaire supprimé." });
  } catch (error) {
    next(error);
  }
}

module.exports = { createComment, getCommentsForTitle, updateComment, deleteComment };
