import React, { useEffect, useState } from "react";
import { Button, Container, Form, Spinner } from "react-bootstrap";
import FormTemplate from "../../components/FormTemplate";
import useFormHook from "../../hooks/useFormHook";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginUserAPI } from "../../service/authAPI";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {
  getLocalStorage,
  getSessionStorage,
  setLocalStorage,
  setSessionStorage,
} from "../../localStorage/storage.js";
import {
  autoLoginUser,
  getUserAction,
} from "../../features/user/userAction.js";
import useSpinner from "../../hooks/useSpinner.js";
import CopyButton from "../../components/CopyPaste/CopyButton.jsx";

const SignInPage = () => {
  const { formData, setFormData, handleOnChange } = useFormHook({});
  const { user } = useSelector((state) => state.userInfo);
  const { spinner, setSpinner } = useSpinner(false);
  //The spinner: btnSpinner syntax means "take the spinner property and call it btnSpinner here."
  // it is not effect to original spinner and setSpinner
  const { spinner: btnSpiner, setSpinner: setBtnSpinner } = useSpinner(false);
  const navi = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const formLogin = [
    {
      type: "text",
      name: "email",
      label: "Email",
      placeholder: "youremail@domain.com",
      required: true,
    },
    {
      type: "password",
      name: "password",
      label: "Password",
      required: true,
      placeholder: "********",
    },
  ];

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setBtnSpinner(true);
    const { email, password } = formData;
    if (email && password) {
      const pendingResp = loginUserAPI({ email, password });
      toast.promise(pendingResp, { pending: "Please wait..." });
      const result = await pendingResp;
      //  console.log(result);
      if (result?.status === "success") {
        toast.success("Login successfully");
        // console.log(result.payload.refreshJWT);
        setBtnSpinner(false);
        setLocalStorage(result.payload.refreshJWT);
        setSessionStorage(result.payload.accessJWT);
        await dispatch(getUserAction());
        //useEffect will check user avaiable in Redux state if yes, direct to user
        return;
      }
      if (result?.status === "error") {
        toast.error(result.message);
        setBtnSpinner(false);
        return;
      }
    } else {
      alert("Please file both forms!");
      setBtnSpinner(false);
    }
  };
  const from = location.state?.from || "/user";
  useEffect(() => {
    // at user URL will check by AuthRoute to check user when refresh page or new tap.
    // otherwise, dispatch autologin by accessJWT to user infomation and then set to Redux again.
    if (getSessionStorage("accessJWT") || getLocalStorage("refreshJWT")) {
      setSpinner(true);
      setTimeout(() => {
        user?._id ? navi(from, { replace: true }) : dispatch(autoLoginUser());
        setSpinner(false);
      }, 1000);

      //setSpinner(false);
    } else {
      setSpinner(false);
    }
  }, [user?._id, navi]);

  return (
    <>
      {!spinner ? (
        <div
          className="p-4 rounded-4 shadow"
          style={{
            width: "100%",
            maxWidth: "380px",
            height: "450px",
            margin: "0 auto",
            background: "#ffffffb5",
          }}
        >
          <h3 className="d-flex justify-content-center">Welcome back!</h3>
          <Container fluid style={{ alignSelf: "center" }}>
            <Form onSubmit={handleOnSubmit}>
              {formLogin.map((frm) => (
                <FormTemplate
                  key={frm.name}
                  {...frm}
                  onChange={handleOnChange}
                />
              ))}
              <div className="d-grid">
                {!btnSpiner ? (
                  <Button type="submit" variant="success">
                    Login
                  </Button>
                ) : (
                  <div className="d-flex justify-content-center align-items-center">
                    <Spinner animation="border" variant="success" />
                  </div>
                )}
              </div>
            </Form>
            <p className="pt-1">
              Forget Password? <Link to="/forget-password">Reset Now</Link>
            </p>
            <hr />
            Demo Login:
            <br /> Admin-user:nouyadin007@gmail.com
            {/* <CopyButton text="nouyadin007@gmail.com" /> */}
            <br />
            pass:123!Aa
            {/* <CopyButton text="123!Aa" /> */}
          </Container>
        </div>
      ) : (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{
            margin: "0 auto",
          }}
        >
          <Spinner
            animation="border"
            variant="primary"
            style={{ width: "5rem", height: "5rem" }}
          ></Spinner>
        </div>
      )}
    </>
  );
};

export default SignInPage;
