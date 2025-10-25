import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import React, { useEffect, useState } from "react";
import style from './addpost.module.css';
import InterCept from "../../files/interCept";

const CreatePost = () => {

    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        Title: "",
        Description: "",
        File: null,
    });

    const [preview, setPreview] = useState(null);
    const [isVideo, setIsVideo] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setFormData((prev) => ({ ...prev, File: file }));
            setIsVideo(file.type.startsWith("video/"));
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview(null);
            setIsVideo(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsCreating(true);

        const data = new FormData();
        data.append("Title", formData.Title);
        data.append("Description", formData.Description);
        data.append("File", formData.File);


        try {
            // const token = localStorage.getItem('id');
            // const res = await axios.post("http://localhost:5000/post/create", data,
            //     {
            //         headers: {
            //             Authorization: `Bearer ${token}`,
            //             "Content-Type": "multipart/form-data",
            //         },
            //     }
            // );

            const res = await InterCept.post('/post/create', data);

            toast.success(res.data.message || "Post created!");
            navigate('/userdashboard')
        } catch (err) {
            console.error("Error:", err);
            toast.error(err.response?.data?.message);
        } finally {
            setIsCreating(false);
        }
    };

    function Back() {
        navigate('/userdashboard')
    }

    useEffect(() => {
        const token = localStorage.getItem('id')
        if (!token) {
            navigate('/signin')
        }
    }, [])

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    return (
        <>
            <div className={style.formContainer}>
                <form onSubmit={handleSubmit} className={style.postForm}>
                    <h2>Create Post</h2>

                    <input
                        type="text"
                        name="Title"
                        placeholder="Title"
                        value={formData.Title}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="Description"
                        placeholder="Description"
                        value={formData.Description}
                        onChange={handleChange}
                        required
                    />

                    <input type="file" onChange={handleFileChange} />

                    {preview && (
                        <div className={style.previewBox}>
                            {isVideo ? (
                                <video
                                    src={preview}
                                    controls
                                    className={style.previewMedia}
                                />
                            ) : (
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className={style.previewMedia}
                                />
                            )}
                        </div>
                    )}

                    <div className={style.btns}>
                        <button type="submit" disabled={isCreating}>
                            {isCreating ? 'Creating…' : 'Create'}
                        </button>
                        <button type="button" onClick={Back}>Cancel</button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default CreatePost;

