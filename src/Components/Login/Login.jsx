import React from "react";
import "./Login.css";
import { IoBed, IoBedOutline } from "react-icons/io5";

const Login = () => {
  return (
    <div className="login h-screen w-screen bg-green-300 flex items-center justify-center">
      <div className="login__container w-full h-full flex items-center justify-center gap-3">
        <div className="login__left">
          <div className="login__leftContainer">
            <div className="login__leftTitle">
              <div className="login__icon">
                <IoBedOutline />
              </div>
              <p>Room Finder</p>
            </div>
            <p className="login__leftSubtitle">
              Find the perfect room anywhere in Kathmandu. <br /> Discover,
              compare, and book verified long-term rooms with ease.
            </p>
          </div>
        </div>
        <div className="login__right">
          <div className="login__rightContainer">
            <div className="login__rightTitle">
              <div className="login__icon">
                <IoBedOutline />
              </div>
              <p>Room Finder</p>
            </div>
            <div className="login__rightSubtitle">
              <p>Login to Your Account</p>
              <span>
                Enter the credentials you used on you created your account
              </span>
            </div>
            <form action="/" className="login__form">
              <input
                type="email"
                placeholder="Email Address"
                className="login__email"
                required
              />
              <input
                type="password"
                placeholder="Passowrd"
                className="login__password"
                required
              />
              <button className="login__btn h-[50px] w-[50px] bg-blue-500 w-full rounded-[10px] text-white font-semibold text-2xl">
                Login
              </button>
            </form>
            <p className="signUp">
              Don't have an account! <a href="#">Sign up</a>{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
