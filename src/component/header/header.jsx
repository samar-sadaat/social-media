import { Link, useNavigate } from "react-router-dom";
import style from './header.module.css'
import { useState } from "react";
import 'primeicons/primeicons.css'
import Notification from "./notification/notification";
import { User } from "../../useContext/useContext";





function Header() {

    const { user } = User()
    const navigate = useNavigate()

    const [isToggled, setIsToggled] = useState(false);

    function logout() {
        const id = localStorage.getItem('id')
        if (id) {
            localStorage.removeItem('id')
            localStorage.removeItem('user')
        }
        navigate('/signin', {replace: true} )

    };


    const handleToggle = () => {
        setIsToggled(!isToggled);
    };


    return (
        <>
            <div className={style.page}>
                <h2 className={style.logo}>Social App</h2>
                <ul className={style.navLinks}>
                    <li>
                        <Link to="/addpost">Add Post</Link>
                    </li>
                    <li className={style.notification}>
                        <Notification user={ user }/>
                        {/* <Link to="/notification"></Link> */}
                    </li>
                    <li className={style.toggelWrapper}>
                        <button className={style.toggel} onClick={handleToggle}>
                            {isToggled ? <i className="pi pi-angle-up"></i> : <i className="pi pi-angle-down"></i>}
                        </button>
                        {isToggled && (
                            <>
                                <div className={style.dropdown}>
                                    <Link to="/profile">Profile</Link>
                                    <button className={style.btn} onClick={logout}>
                                        Logout
                                    </button>
                                </div>
                            </>
                        )}
                    </li>
                </ul>
            </div>
        </>
    )
}

export default Header;