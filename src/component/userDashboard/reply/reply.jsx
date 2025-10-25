import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import styles from './reply.module.css';
import 'primeicons/primeicons.css'
import { useEffect, useState } from "react";
import socket from "../../../socket";
import InterCept from "../../../files/interCept";
import { format } from "timeago.js";

const ReplyForm = ({ commentId, onSuccess }) => {
  const initialValues = { replyText: "" };
  const [replies, setReplies] = useState([]);
  const [showReply, setShowReply] = useState(false);

  const validationSchema = Yup.object({
    replyText: Yup.string()
  });

  useEffect(() => {
    const fetchReplies = async () => {
      try {
        // const token = localStorage.getItem("id");
        // const res = await axios.get(`http://localhost:5000/reply/${commentId}/replycomment`,
        //   {
        //     headers: {
        //       Authorization: `Bearer ${token}`
        //     }
        //   });

        const res = await InterCept.get(`/reply/${commentId}/replycomment`);
        setReplies(res.data.reply);
      } catch (err) {
        console.error("Error loading comments:", err);
      }
    };
    if (showReply) {
      fetchReplies();
    }

    socket.on('replyAdded', fetchReplies);

    return () => {
      socket.off('replyAdded', fetchReplies);
    };

  }, [showReply, commentId]);

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      // const token = localStorage.getItem("id");
      // await axios.post(`http://localhost:5000/reply/${commentId}/replycomment`,
      //   { text: values.replyText },
      //   { headers: { Authorization: `Bearer ${token}` } }
      // );

      await InterCept.post(`/reply/${commentId}/replycomment`, { text: values.replyText })

      resetForm();
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error("Failed to post reply:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>

      <button
        type="button"
        className={`${styles.toggleBtn} ${showReply ? styles.on : styles.off}`}
        onClick={() => setShowReply(!showReply)}
      >
        {showReply ? <i className="pi pi-angle-up"></i> : <i className="pi pi-angle-down"></i>}
      </button>
      {showReply && (
        <div className={styles.commentList}>
          {replies.length === 0 && <p>No comments yet.</p>}
          {replies.map((reply) => (
            <div key={reply._id} className={styles.comment}>
              <div className={styles.commentHeader}>
                <div className={styles.profileName}>
                  <img
                    src={reply?.userId?.profileUrls?.small || "https://www.w3schools.com/howto/img_avatar.png"}
                    alt="User Avatar"
                    className={styles.userAvatar}
                  />
                  <strong>{reply.userId?.name || "Unknown"}</strong>
                </div>
                <span className={styles.time}>
                  {format(reply.createdAt)}
                </span>
              </div>
              <p className={styles.text}>{reply.text}</p>
            </div>
          ))}
        </div>
      )}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className={styles.form}>
            <Field
              name="replyText"
              type="text"
              placeholder="Write your reply..."
              className={styles.text}
            />
            {/* <ErrorMessage
              name="replyText"
              component="div"
              className={styles.error}
            /> */}

            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.button}
            >
              {isSubmitting ? "Posting..." : "Reply"}
            </button>
          </Form>
        )}
      </Formik>

    </>
  );
};

export default ReplyForm;
