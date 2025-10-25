import './App.css'
import { Route, Routes } from 'react-router-dom'
import SignUp from './component/signup/signup'
import SignIn from './component/signin/singIn'
import UserDasboard from './component/userDashboard/userdashboard'
import Addpost from './component/addpost/addpost'
import Profile from './component/profile/profile'
import NotFound from './NotFound/notFound';
import GuestRoute from './privateRoute/guestRoute'
import PrivateRoute from './privateRoute/privateRoute'
import Notification from './component/header/notification/notification'


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={
          <GuestRoute>
            <SignUp/>
          </GuestRoute>
        } />
        <Route path="/signin" element={
          <GuestRoute>
            <SignIn/>
          </GuestRoute>
        } />
        <Route path='/userdashboard' element={
          <PrivateRoute>
            <UserDasboard />
          </PrivateRoute>
        } />
        <Route path='/addpost' element={
          <PrivateRoute>
            <Addpost />
          </PrivateRoute>
        } />
        <Route path='/profile' element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        } />

        <Route path='/notification' element={
          <PrivateRoute>
            <Notification />
          </PrivateRoute>
        } />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App;
