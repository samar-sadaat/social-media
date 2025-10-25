import toast from "react-hot-toast";
import Header from "../header/header";
import { useEffect } from "react";
import { useState } from "react";
// import { FaHeart } from "react-icons/fa";
import style from './userdashboard.module.css'
import LikeButton from "./like/like";
import CommentSection from "./comment/comment";
import InterCept from '../../files/interCept';
import { format } from "timeago.js";
import Loader from "../loader/loader";
import Connection from './connection/connection';
import { User } from "../../useContext/useContext";
import socket from "../../socket";



function UserDashboard() {
    const [posts, setPost] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const { user } = User();

    const getPost = async () => {
        try {
            // const token = localStorage.getItem('id');
            // const res = await axios.get("http://localhost:5000/post",
            //     {
            //         headers: {
            //             Authorization: `Bearer ${token}`,
            //         },
            //     }

            // );
            const res = await InterCept.get('/post');
            setPost(res.data.Userpost)

            toast.success(res.data.message || "Post");
        } catch (err) {
            console.error("Error:", err);
            toast.error(err.response?.data?.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getPost()
    }, []);

    useEffect(() => {
    if (user?._id) {
      socket.emit("registerUser", user._id);
    }
  }, [user]);

    return (
        <>
            {isLoading ? (
                <Loader />
            ) : (
                <>
                    <Header />
                    <div className={style.postContainer}>
                        {posts.map((post) => {
                            // const formattedDate = new Date(post.createdAt).toLocaleString();
                            // const formattedDate = new Date(post.createdAt).toLocaleDateString();
                            const formattedDate = new Date(post.createdAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                            });
                            return (
                                <>
                                    <div key={post._id} className={style.postCard}>
                                        <div className={style.postHeader}>
                                            <div className={style.postUser}>
                                                <img
                                                    src={post.userId.profileUrls.small || "https://www.w3schools.com/howto/img_avatar.png"}
                                                    alt="User Avatar"
                                                    className={style.userAvatar}
                                                />
                                                <div>
                                                    <h4 className={style.userName}>{post.userId?.name || "Anonymous"}</h4>
                                                    <div className={style.timeBox}>
                                                        <p className={style.postTime}>{formattedDate}</p>
                                                        <p className={style.postTime}>{format(post.createdAt)}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            {user._id !== post.userId._id && (
                                                <Connection followToId={post.userId._id} />
                                            )}
                                        </div>
                                        <div className={style.postBody} >
                                            <div className="p-4">
                                                <h2 className={style.postTitle}>{post.title}</h2>
                                                <p className={style.postDescription}>{post.description}</p>
                                            </div>
                                            <div className={style.postMedia}>
                                                {post.mediaUrl && (
                                                    post.mediaType === 'video' ? (
                                                        <video controls className={style.videoPlayer}>
                                                            <source src={post.mediaUrl} type="video/mp4" />
                                                            Your browser does not support the video tag.
                                                        </video>
                                                    ) : (
                                                        <img src={post.mediaUrl} alt={post.title} className={style.imageMedia} />
                                                    )
                                                )}
                                            </div>
                                            {/* <img src={`${post.mediaUrl}`} alt={post.title} className={style.postImage} /> */}

                                            <div className={style.section}>
                                                <LikeButton post={post} />
                                                <CommentSection post={post} />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )
                        })}
                    </div>
                </>
            )}
        </>
    )
}


export default UserDashboard;