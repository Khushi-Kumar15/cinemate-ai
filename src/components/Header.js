import { auth } from "../utils/firebase";
import { useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { LOGO, SUPPORTED_LANGUAGES } from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";
const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch);

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        navigate("/error");
      });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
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
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleGptSearchClick = () => {
    dispatch(toggleGptSearchView());
  };

  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  return (
    <div className="fixed top-0 left-0 z-20 w-full px-12 py-5 flex justify-between ">
      <img className="w-36 h-auto" src={LOGO} alt="Netflix Logo" />

      {user && (
        <div className="flex p-2 pointer-events-auto">
          {showGptSearch && (
            <select
              onChange={handleLanguageChange}
              className="bg-gray-900 text-white p-2 m-2"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.identifier} value={lang.identifier}>
                  {lang.name}
                </option>
              ))}
            </select>
          )}
          <button
            onClick={() => {
              console.log("GPT BUTTON CLICKED");
              handleGptSearchClick();
            }}
            className="py-2 px-4 my-2 bg-purple-800 text-white rounded-lg mx-4"
          >
            {showGptSearch ? "Home page" : "GPT-Search"}
          </button>
          <img
            className="w-16 mr-4 h-15 p-2 "
            alt="usericon"
            src={user.photoURL}
          />
          <button
            onClick={handleSignOut}
            className="font-bold  py-2 px-4 text-white rounded-lg bg-purple-800 "
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
