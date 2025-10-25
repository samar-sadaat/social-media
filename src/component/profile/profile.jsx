import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Formik, Form, Field } from "formik";
import styles from "./profile.module.css";
import axios from "axios"
import { User } from "../../useContext/useContext";
import InterCept from "../../files/interCept";
import Loader from "../loader/loader";
import DashboardStats from "./info/info";

function Profile() {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { user, setUser } = User();

  const initialValues = {
    profile: user.profileUrls,
    name: user.name,
    email: user.email,
    age: user.age,
  }

  function Back() {
    navigate('/userdashboard')
  }

  setTimeout(()=>{
    setIsLoading(false)
  },100)

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className={styles.main}>
          <div className={styles.container}>
            <h1 className={styles.title}>Profile</h1>

            <Formik
              initialValues={
                initialValues
              }
              onSubmit={async (values) => {
                try {
                  setLoading(true);

                  const formData = new FormData();
                  formData.append("name", values.name);
                  formData.append("age", values.age);
                  if (values.profile) {
                    formData.append("Profile", values.profile);
                  }

                  // const res = await axios.put("http://localhost:5000/user/profile", formData, {
                  //   headers: {
                  //     "Content-Type": "multipart/form-data",
                  //     Authorization: `Bearer ${localStorage.getItem("id")}`,
                  //   },
                  // });

                  const res = await InterCept.put("/user/profile", formData);
                  toast.success(res.data.message || "Profile updated successfully");

                  if (res.data.user) {
                    setUser(res.data.user);
                  }
                } catch (err) {
                  console.error(err);
                  toast.error(
                    err.response?.data?.message || "Error updating profile"
                  );
                } finally {
                  setLoading(false);
                }
              }}
            >
              {({ setFieldValue }) => (
                <Form className={styles.box}>
                  <div className={styles.preview}>
                    <label className={styles.label}>Profile Image</label>

                    <div className={styles.imageWrapper}>
                      {preview ? (
                        <div className={styles.previewContainer}>
                          <div
                            className={styles.imgPreview}
                            style={{
                              backgroundImage: `url(${preview})`,
                            }}
                          ></div>
                          <label htmlFor="fileInput" className={styles.updateLabel}>
                            Update
                          </label>
                        </div>
                      ) : initialValues.profile?.large ? (
                        <div className={styles.previewContainer}>
                          <div
                            className={styles.imgPreview}
                            style={{
                              backgroundImage: `url(${initialValues.profile.large})`,
                            }}
                          ></div>
                          <label htmlFor="fileInput" className={styles.updateLabel}>
                            Update
                          </label>
                        </div>
                      ) : (
                        <div className={styles.noImageBox}>
                          <p className={styles.noImageText}>Please select profile pic</p>
                          <label htmlFor="fileInput" className={styles.selectLabel}>
                            Select Profile Pic
                          </label>
                        </div>
                      )}
                    </div>

                    <DashboardStats userId={user._id}/>

                    <input
                      id="fileInput"
                      type="file"
                      className={styles.fileInput}
                      accept="image/*"
                      onChange={(event) => {
                        const file = event.currentTarget.files[0];
                        setFieldValue("profile", file);
                        if (file) setPreview(URL.createObjectURL(file));
                      }}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Name</label>
                    <Field type="text" name="name" className={styles.input} />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Email</label>
                    <Field
                      type="email"
                      name="email"
                      disabled
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Age</label>
                    <Field type="number" name="age" className={styles.input} />
                  </div>

                  <div className={styles.btns}>
                    <button type="submit" disabled={loading} className={styles.button}>
                      {loading ? "Saving..." : "Save"}
                    </button>
                    <button type="button" className={styles.button} onClick={Back}>Cancel</button>
                  </div>

                </Form>
              )}
            </Formik>
          </div>
        </div >
      )}
    </>
  );
}

export default Profile;
