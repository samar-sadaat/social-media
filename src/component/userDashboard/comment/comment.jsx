import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
// import { FaRegComment } from "react-icons/fa";
import 'primeicons/primeicons.css'
import styles from "./comment.module.css";
import ReplyForm from "../reply/reply";
import socket from "../../../socket";
import InterCept from "../../../files/interCept";
import { format } from "timeago.js";

export default function CommentSection({ post }) {
    const [comments, setComments] = useState([]);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);
    const [showComments, setShowComments] = useState(false);


    useEffect(() => {
        const fetchComments = async () => {
            try {
                // const token = localStorage.getItem("id");
                // const res = await axios.get(`http://localhost:5000/comment/${post._id}/comments`,
                //     {
                //         headers: {
                //             Authorization: `Bearer ${token}`
                //         }
                //     });

                const res = await InterCept.get(`/comment/${post._id}/comments`);
                setComments(res.data.comments);
            } catch (err) {
                console.error("Error loading comments:", err);
            }
        };

        if (showComments) {
            fetchComments();
        };

        socket.on("commentAdded", fetchComments);

        return () => {
            socket.off("commentAdded", fetchComments);
        };
    }, [showComments, post._id]);

    const handlePost = async (e) => {
        e.preventDefault();

        if (!text.trim()) return;

        setLoading(true);
        try {
            // const token = localStorage.getItem("id");
            // const res = await axios.post(`http://localhost:5000/comment/${post._id}/comments`, { text },
            //     {
            //         headers: {
            //             Authorization: `Bearer ${token}`
            //         }
            //     }
            // );

            const res = await InterCept.post(`/comment/${post._id}/comments`, { text });
            setComments((prev) => [res.data.comment, ...prev]);
            setText("");
            if (!showComments) setShowComments(true);
        } catch (err) {
            console.error("Error posting comment:", err);
            toast.error(err.response?.data?.message);
        } finally {
            setLoading(false);
        }
    };

    //   const handleDelete = async (commentId) => {
    //     const token = localStorage.getItem("token");
    //     if (!window.confirm("Are you sure you want to delete this comment?")) return;

    //     try {
    //       await axios.delete(`http://localhost:5000/comment/${commentId}`, {
    //         headers: { Authorization: `Bearer ${token}` },
    //       });
    //       setComments((prev) => prev.filter((c) => c._id !== commentId));
    //     } catch (err) {
    //       console.error("Error deleting comment:", err);
    //       alert("You can only delete your own comments");
    //     }
    //   };

    return (
        <>
            <div className={styles.container}>
                <form onSubmit={handlePost} className={styles.form}>
                    <input
                        type="text"
                        className={styles.input}
                        placeholder="Write a comment..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button type="submit" className={styles.button} disabled={loading}>
                        {loading ? "Posting..." : "Post"}
                    </button>
                </form>
                <button
                    type="button"
                    className={`${styles.toggleBtn} ${showComments ? styles.on : styles.off}`}
                    onClick={() => setShowComments(!showComments)}
                >
                    {showComments ? <i className="pi pi-angle-up"></i> : <i className="pi pi-angle-down"></i>}
                </button>
                {showComments && (

                    <div className={styles.commentList}>
                        {comments.length === 0 && <p>No comments yet.</p>}
                        {comments.map((comment) => (
                            <div key={comment._id} className={styles.comment}>
                                <div className={styles.commentText}>
                                    <div className={styles.commentHeader}>
                                        <div className={styles.profileName}>
                                            <img
                                                src={comment?.userId?.profileUrls?.small || "https://www.w3schools.com/howto/img_avatar.png"}
                                                alt="User Avatar"
                                                className={styles.userAvatar}
                                            />
                                            <strong>{comment.userId?.name || "Unknown"}</strong>
                                        </div>
                                        {/* <span className={styles.time}>
                                            {new Date(comment.createdAt).toLocaleString()}
                                        </span> */}
                                        <span className={styles.time}>
                                            {format(comment.createdAt)}
                                        </span>
                                    </div>
                                    <span className={styles.text}>{comment.text}</span>
                                </div>
                                <ReplyForm
                                    commentId={comment._id}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </>
    );
}
