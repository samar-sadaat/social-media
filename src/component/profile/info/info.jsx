import React, { useEffect, useState } from "react";
import styles from "./info.module.css";
import InterCept from "../../../files/interCept";


function DashboardStats({ userId }) {
    const [stats, setStats] = useState({
        postCount: 0,
        likeCount: 0,
        connectionCount: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);

                const resPost = await InterCept.get("/post/count");
                const res = await InterCept.get('/connection/count');

                setStats({
                    postCount: resPost.data.postCount,
                    likeCount: resPost.data.likeCount,
                    connectionCount: res.data.count
                });
            } catch (err) {
                console.error("Error fetching stats:", err);
            } finally {
                setLoading(false);
            }
        };

        if (userId) fetchStats();
    }, [userId]);

    if (loading) {
        return <p className={styles.loading}>Loading...</p>;
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h3>Posts</h3>
                <p>{stats.postCount}</p>
            </div>

            <div className={styles.card}>
                <h3>Likes</h3>
                <p>{stats.likeCount}</p>
            </div>

            <div className={styles.card}>
                <h3>Connections</h3>
                <p>{stats.connectionCount}</p>
            </div>
        </div>
    );
}

export default DashboardStats;
