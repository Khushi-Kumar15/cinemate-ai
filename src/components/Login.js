
import { useState } from "react";
import Header from "./Header";

const Login = () => {

const [isSignInForm,setIsSignInForm]=useState(true);

const toggleSignInForm=()=>{
setIsSignInForm(!isSignInForm);
}


  return (
    <div className="relative w-full h-screen">

      {/* Background */}
      <img
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/8bb27017-c41b-40e2-b47d-263711819ff2/web/IN-en-20261207-TRIFECTA-perspective_ff5598ee-7dd4-458a-8775-5ac7ea6a1121_large.jpg"
        alt="background"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <Header />

      {/* Form */}
      <div className="relative z-10 flex justify-center items-center h-full">
        <form className="flex flex-col w-4/12 p-12 bg-black/80 text-white rounded-lg">

          <h1 className="text-3xl font-bold mb-6">{isSignInForm ? "Sign In" : "Sign Up"}</h1>

          <input
            type="text"
            placeholder="Email Address"
            className="p-3 m-2 bg-gray-700 rounded"
          />

         {!isSignInForm && <input
            type="text"
            placeholder="Full Name"
            className="p-3 m-2 bg-gray-700 rounded"
          />
         }

          <input
            type="password"
            placeholder="Password"
            className="p-3 m-2 bg-gray-700 rounded"
          />

          <button className="p-3 m-2 bg-red-600 rounded cursor-pointer">
            {isSignInForm ? "Sign In" : "Sign Up"}
          </button>
<p className="text-white p-4 font-bold cursor-pointer" onClick={toggleSignInForm}>{isSignInForm ? "New to Netflix? Sign Up Now" : "Already registered? Sign In"}</p>
        </form>
      </div>
    </div>
  );
};

export default Login;