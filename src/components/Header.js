import React from 'react'
import { auth } from '../utils/firebase';
import { useEffect } from 'react';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addUser,removeUser } from '../utils/userSlice';
import { LOGO } from '../utils/constants';
const Header = () => {
  const navigate=useNavigate();
  const dispatch=useDispatch();
  const user=useSelector(store=>store.user);

const handleSignOut=()=>{
  signOut(auth).then(() => {
  
}).catch((error) => {
 navigate("/error");
});
}

 useEffect(() => {
  const unsubscribe=  onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          }),
        );
        navigate("/browse")
      } else {
        dispatch(removeUser());
        navigate("/")
      }
    });
    return ()=>unsubscribe();
  }, []);

  return (
    <div className="absolute top-0 left-0 z-10 w-full px-12 py-5 flex justify-between">
      <img
        className="w-36 h-auto"
        src={LOGO}
        alt="Netflix Logo"
      />

      {user && <div className="flex p-2">
      <img 
      className="w-12 h-15 p-2 "
      alt="usericon" src={user.photoURL} />
      <button onClick={handleSignOut} className="font-bold text-black p-3 rounded-lg bg-white ">Sign Out</button>
      </div>}
    </div>
  );
};

export default Header;