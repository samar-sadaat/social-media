import React, { useEffect, useState } from "react";
import styles from "./connection.module.css";
import InterCept from "../../../files/interCept";
import toast from "react-hot-toast";

function Connection({ followToId }) {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null); 

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await InterCept.get(`/connection/status?followToId=${followToId}`);
        // You can modify backend to return `status` too
        setStatus(res.data.status || null);
      } catch (err) {
        console.error("Error checking connection status:", err);
      }
    };

    if (followToId) fetchStatus();
  }, [followToId]);

  const handleFollow = async () => {
    if (!followToId) {
      toast.error("Missing user ID!");
      return;
    }

    setIsLoading(true);
    try {
      const res = await InterCept.post(`/connection/connect?followToId=${followToId}`);
      toast.success("Follow request sent!");
      setStatus("pending");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnfollow = async () => {
    if (!followToId) return;
    setIsLoading(true);

    try {
      await InterCept.post(`/connection/unfollow?followToId=${followToId}`);
      toast.success("Unfollowed successfully");
      setStatus(null);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to unfollow");
    } finally {
      setIsLoading(false);
    }
  };

  const renderButtonText = () => {
    if (isLoading) return "Processing...";
    if (status === "pending") return "Requested";
    if (status === "accepted") return "Following";
    return "Follow";
  };

  const renderButtonAction = () => {
    if (status === "accepted") return handleUnfollow;
    if (status === "pending") return null;
    return handleFollow;
  };

  return (
    <div className={styles.container}>
      <button
        onClick={renderButtonAction()}
        disabled={isLoading || status === "pending"}
        className={`${styles.button} 
          ${status === "accepted" ? styles.unfollow : ""}
          ${status === "pending" ? styles.pending : ""}
          ${isLoading ? styles.loading : ""}`}
      >
        {renderButtonText()}
      </button>
    </div>
  );
}

export default Connection;


