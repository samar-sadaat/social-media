import React, { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import toast from "react-hot-toast";
import styles from "./like.module.css";
import axios from 'axios';
import socket from "../../../socket";
import InterCept from "../../../files/interCept";
import { User } from "../../../useContext/useContext";


function LikeButton({ post }) {
    const [liked, setLiked] = useState(post.isLiked || false);
    const [count, setCount] = useState(post.likeCount || 0);

    const { user } = User();

    const isActive = liked || post.likeCount >= 1;

    useEffect(() => {
        const handleLikeUpdate = ({ postId, likeCount, userName, liked, userId, userProfileUrl }) => {
            if (postId.toString() !== post._id.toString()) return;

            setCount(likeCount);

            if (user?._id === userId) {
                setLiked(liked);
                return;
            }

            if (user?._id === post.userId?._id && liked) {
                toast.success(
                    <div className={styles.toast}>
                        <img
                            src={userProfileUrl || "/default-avatar.png"}
                            alt={userName}
                            className={styles.toastImage}
                        />
                        <span className={styles.toastText}>
                            <strong>{userName}</strong> liked your post
                        </span>
                    </div>
                );
            }
        };

        socket.on("likeUpdated", handleLikeUpdate);

        return () => {
            socket.off("likeUpdated", handleLikeUpdate);
        }

    }, [post._id]);
    const handleLike = async () => {
        try {
            const res = await InterCept.put(`/post/${post._id}/like`, {})
            setLiked(res.data.liked);
            setCount(res.data.likeCount);
        } catch (err) {
            console.error(err);
        }

    };


    return (
        <button
            onClick={handleLike}
            className={`${styles.button} ${liked ? styles.liked : ""}`}
        >
            <FaHeart
                className={`${styles.icon} ${isActive ? styles.iconLiked : ""}`}
            />
            <span className={styles.count}>{count}</span>
        </button>
    );
}
export default LikeButton;