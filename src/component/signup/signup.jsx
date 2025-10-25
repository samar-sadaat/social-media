import { useState } from 'react';
import Header from '../header/header'
import axios from 'axios';
import toast from "react-hot-toast";
import { useFormik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import { eyeOff } from 'react-icons-kit/feather/eyeOff';
import { eye } from 'react-icons-kit/feather/eye';
import style from'./signup.module.css'
const validate = values => {
    const errors = {};

    // Name
    if (!values.name?.trim()) {
        errors.name = "Name is required";
    } else if (values.name.length < 3) {
        errors.name = "Name must be at least 3 characters";
    }

    // Email
    if (!values.email?.trim()) {
        errors.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z]+\.[A-Z]{2,}$/i.test(values.email)) {
        errors.email = "Invalid email address";
    }

    // Age
    if (!values.age?.trim()) {
        errors.age = "Age is required";
    }

    // Password
    if (!values.password) {
        errors.password = "Password is required";
    } else if (values.password.length < 8) {
        errors.password = "Password must be at least 8 characters";
    }

    return errors;
};



function InputData() {
    const navigate = useNavigate();
    // const [dataShow, setdataShow] = useState([]);
    const [isEditMode, setIsEditMode] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const passwordToggle = () => {
        setShowPassword(!showPassword);
    };

    const nameKey = (e) => {
        if (!/^[A-Za-z ]+$/.test(e.key)) {
            e.preventDefault();
        }

        if (e.key === " " && e.target.selectionStart === 0) {
            e.preventDefault();
        }

        if (e.key === " " && e.target.value[e.target.selectionStart - 1] === " ") {
            e.preventDefault();
        }
    };

    const emailKey = (e) => {
        if (e.key === ' ') {
            e.preventDefault();
        }
    };

    const ageKey = (e) => {
        if (
            e.key === "Backspace" ||
            e.key === "Delete" ||
            e.key === "Tab" ||
            e.key === "ArrowLeft" ||
            e.key === "ArrowRight"
        ) {
            return;
        }
        if (e.key === ' ') {
            e.preventDefault();
        }

        if (/^[A-Za-z ]+$/.test(e.key) || e.target.value.length >= 3) {
            e.preventDefault();
        }

    };

    const passwordKey = (e) => {
        if (e.key === ' ') {
            e.preventDefault();
        }
    };




    // async function handleEdit(user) {

    //     formik.values.name = user.Name;
    //     formik.values.email = user.Email;
    //     formik.values.age = user.Age;
    //     formik.values.password = user.Password;

    //     await setIsEditMode(true);
    //     window.scrollTo({ top: 0, behavior: 'smooth' });
    // }

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            age: '',
            password: ''
        },

        validate,
        onSubmit: async values => {
            const objUser = {
                Name: values.name,
                Email: values.email.toLowerCase(),
                Age: values.age,
                Password: values.password
            };

            try {
                if (isEditMode) {
                    const res = await axios.patch(`http://localhost:4000/user/update/`, objUser);
                    console.log("Updated:", res.data);
                    toast.success("User updated successfully!");
                    setIsEditMode(false);
                    formik.resetForm();
                } else {
                    try {
                        const res = await axios.post("https://social-media-backend-yq8s.onrender.com/user/signup", objUser);
                        toast.success("Signup successful!");
                        console.log("Created:", res.data);
                        formik.resetForm();
                        navigate('/signin');
                    } catch (err) {
                        toast.error(err.response?.data?.message || "Signup failed");
                    }
                }

                // dataGet();
            } catch (err) {
                toast.error(err.response?.data?.message || "Something went wrong");
                console.error(err.response?.data || err.message);
            }

        }
    });


    // async function dataGet() {
    //     try {
    //         const res = await axios.get("http://localhost:4000/user/");
    //         setdataShow(res.data);
    //     } catch (err) {
    //         toast.error("Failed to fetch data");
    //         console.error(err.response?.data || err.message);
    //     }
    // }

    // async function userDel(Email) {
    //     try {
    //         const res = await axios.delete(`http://localhost:4000/user/del/${Email}`);
    //         console.log("Deleted:", res.data);
    //         toast.success("User deleted!");
    //         if(Email === res.data){
    //             formik.resetForm();
    //             setIsEditMode(false);
    //         }
    //         dataGet();
    //     } catch (err) {
    //         console.error(err.response?.data || err.message);
    //         toast.error("Failed to delete user");
    //     }
    // }

    // useEffect(() => {
    //     dataGet();
    // }, [])



    return (
        <>
            {/* <Header /> */}
            <div className={style.formContainer}>
                <div className={style.formCard}>
                    <h2 className={style.title}>{isEditMode ? "Update Teacher" : "User Signup"}</h2>
                    <form id="form" className={style.formFields} onSubmit={formik.handleSubmit}>
                        <div>
                            <input type="text"
                                className={style.input}
                                name="name"
                                value={formik.values.name}
                                placeholder="Name"
                                onKeyDown={nameKey}
                                onChange={formik.handleChange} />
                            {formik.errors.name ? <p style={{ color: 'red' }}>{formik.errors.name}</p> : null}
                        </div>
                        <div>
                            <input type="email"
                                className={style.input}
                                name="email"
                                value={formik.values.email}
                                placeholder="Email"
                                onKeyDown={emailKey}
                                onChange={formik.handleChange}
                            />
                            {formik.errors.email ? <p style={{ color: 'red' }}>{formik.errors.email}</p> : null}
                        </div>
                        <div>
                            <input type="text"
                                className={style.input}
                                name="age"
                                value={formik.values.age}
                                placeholder="Age"
                                onKeyDown={ageKey}
                                onChange={formik.handleChange} />
                            {formik.errors.age ? <p style={{ color: 'red' }}>{formik.errors.age}</p> : null}
                        </div>
                        <div className={style.relative}>
                            <input type={showPassword ? 'text' : 'password'}
                                className={style.input}
                                name="password"
                                value={formik.values.password}
                                placeholder="Password"
                                onKeyDown={passwordKey}
                                onChange={formik.handleChange}
                                disabled={isEditMode}
                                style={{ cursor: isEditMode ? "not-allowed" : "text" }} />
                            <button
                                type='button'
                                icon={showPassword ? eyeOff : eye}
                                size={20}
                                onClick={passwordToggle}
                                className={style.absolute}
                            >{showPassword ? "Hide" : "Show"}</button>
                            {formik.errors.password ? <p style={{ color: 'red' }}>{formik.errors.password}</p> : null}
                        </div>
                        <input type="submit" value={isEditMode ? "Update" : "Signup"} className={style.btn} />
                    </form>
                    <div className={style.signup}>Already have an account? <Link to={'/signin'}>SignIn</Link></div>
                </div>
            </div>
        </>
    )
}

export default InputData;