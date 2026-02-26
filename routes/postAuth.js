const Post = require("../models/Post");
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

router.post("/posts", async (req, res) => {
    try{
        const post = new Post(req.body);
        await post.save()
        res.json({ data: post, message: "Пост успешно создан" })
    } catch(err) {
        res.status(500).json({ message: "Ошибка при создании поста", error: err.message });
    }
})

router.get("/posts", async (req, res) => {
    const posts = await Post.find();
    res.json(posts);
})

router.get("/post/:id", async (req, res) => {
    const post = await Post.findById(req.params.id);
    res.json(post);
})

router.get("/myposts/:userId", async (req, res) => {
    const posts = await Post.find({ userId: req.params.userId });
    if (!posts) {
        return res.status(404).json({ message: "Посты не найдены" });
    }
    res.json(posts);
})

router.put("/post/:id", async (req, res) => {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!post) {
        return res.status(404).json({ message: "Пост не найден" });
    }
    res.json({data: post, message: "Пост успешно обновлен"});

})

router.delete("/post/:id", async (req, res) => {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
        return res.status(404).json({ message: "Пост не найден" });
    }
    res.json({ message: "Пост успешно удален" });
})