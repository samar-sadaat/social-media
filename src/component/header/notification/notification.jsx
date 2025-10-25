import React, { useState, useEffect, useRef } from "react";
import styles from "./notification.module.css";
import { Bell } from "lucide-react";
import InterCept from "../../../files/interCept";
import socket from "../../../socket";
import toast from "react-hot-toast";

function Notification({ user }) {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const bellRef = useRef();

  // 🟢 Fetch notifications initially
  const fetchNotifications = async () => {
    try {
      const res = await InterCept.get("/connection/notifications");
      setNotifications(res.data.notifications || []);
    } catch (err) {
      console.error("Error fetching notifications:", err);
      toast.error("Failed to load notifications");
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // 🟡 Real-time notifications via Socket.IO
  useEffect(() => {
    if (!user?._id) return;

    // Register the user’s socket room
    socket.emit("registerUser", user._id);

    // Listen for new notifications
   socket.on("newNotification", (data) => {
      if (data.receiverId === user._id) {
        setNotifications((prev) => [data, ...prev]);
        toast.success("New notification received!");
      }
    });

    // Listen for accepted/rejected actions
   socket.on("action", (data) => {
      if (data.data?.followById === user._id) {
        toast.success(data.message);
        fetchNotifications(); // refresh list
      }
    });

    // Listen for unfollows (optional)
    socket.on("unfollow", (data) => {
      if (data.connection?.followToId === user._id) {
        toast(data.message);
        fetchNotifications();
      }
    });

    // Cleanup listeners when component unmounts
    return () => {
      socket.off("newNotification");
      socket.off("action");
      socket.off("unfollow");
    };
  }, [user?._id]);

  // 🔻 Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (bellRef.current && !bellRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Handle Accept/Reject
  const handleRespond = async (id, action) => {
    try {
      const res = await InterCept.post("/connection/respond", {
        connectionId: id,
        action,
      });

      toast.success(res.data.message);
      setNotifications((prev) =>
        prev.map((n) =>
          n._id === id
            ? {
                ...n,
                status: action === "accept" ? "accepted" : "rejected",
                notification: {
                  ...n.notification,
                  message:
                    action === "accept"
                      ? "You accepted this follow request"
                      : "You rejected this follow request",
                  isRead: true,
                },
              }
            : n
        )
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  const unreadCount = notifications.filter((n) => !n.notification).length;

  return (
    <div className={styles.bellContainer} ref={bellRef}>
      <button
        className={styles.bellButton}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Bell className={styles.bellIcon} />
        {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          <h4 className={styles.heading}>Notifications</h4>
          {notifications.length === 0 ? (
            <p className={styles.empty}>No notifications yet</p>
          ) : (
            notifications.map((n) => (
              <div
                key={n._id}
                className={`${styles.notification} 
                `}
                // ${!n.notification.isRead ? styles.unread : ""}
              >
                <strong>{n.followById?.name || "Someone"}</strong>{" "}
                {/* {n.notification.message} */}

                {n.status === "pending" && (
                  <div className={styles.actions}>
                    <button
                      className={`${styles.btn} ${styles.accept}`}
                      onClick={() => handleRespond(n._id, "accept")}
                    >
                      Accept
                    </button>
                    <button
                      className={`${styles.btn} ${styles.reject}`}
                      onClick={() => handleRespond(n._id, "reject")}
                    >
                      Reject
                    </button>
                  </div>
                )}

                {n.status === "accepted" && (
                  <span className={styles.accepted}>Accepted</span>
                )}
                {n.status === "rejected" && (
                  <span className={styles.rejected}>Rejected</span>
                )}

                <span className={styles.time}>
                  {new Date(n.createdAt).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default Notification;
