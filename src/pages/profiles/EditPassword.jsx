import { Button, Form, Modal, Spinner } from "react-bootstrap";
import FormTemplate from "../../components/FormTemplate";
import useFormHook from "../../hooks/useFormHook";
import { toast } from "react-toastify";
import useSpinner from "../../hooks/useSpinner";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getUserAction,
  updateUserPasswordAction,
} from "../../features/user/userAction";
import { useEffect } from "react";

const EditPasword = ({ showPWD, setShowPWD }) => {
  const { formData, setFormData, handleOnChange, pwdErrors, setPwdErrors } =
    useFormHook({});

  const { user } = useSelector((state) => state.userInfo);
  const { spinner, setSpinner } = useSpinner(false);
  const dispatch = useDispatch();
  const errorForm = {
    cpassword: "",
    password: "",
    Currentpassword: "",
  };
  const [frmError, setFrmError] = useState(errorForm);
  const formSignup = [
    {
      type: "password",
      name: "Currentpassword",
      label: "Current Password",
      required: true,
      placeholder: "*******",
      value: formData.Currentpassword || "",
    },
    {
      type: "password",
      name: "password",
      label: "New Password",
      required: true,
      placeholder: "*******",
      value: formData.password || "",
    },
    {
      type: "password",
      name: "cpassword",
      label: "Comfirm Password",
      required: true,
      placeholder: "*******",
      value: formData.cpassword || "",
    },
  ];
  const emptyForm = {
    password: "",
    cpassword: "",
    Currentpassword: "",
  };
  const handleClose = () => {
    setShowPWD(false);
    setFormData(emptyForm);
  };
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    //clear when passwor match

    const pendingResp = dispatch(updateUserPasswordAction(formData));
    toast.promise(pendingResp, { pending: "Please wait..." });
    setSpinner(true);
    const result = await pendingResp;
    //console.log(result, " Result");
    if (result?.status === "success") {
      setFormData(emptyForm);
      toast.success(result?.message);
      setSpinner(false);
      setPwdErrors([]);
      dispatch(getUserAction());
      handleClose();
    }

    if (result?.status === "error") {
      toast.error(result?.message);
      setSpinner(false);
    }
  };
  // useEffect(() => {
  //   setFormData({ ...formData, email: user.email });
  // }, []);

  return (
    <div className="mt-5">
      <Modal show={showPWD} onHide={handleClose}>
        <Form onSubmit={handleOnSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>Please Change your password:</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {formSignup.map((frm) => (
              <FormTemplate
                key={frm.name}
                {...frm}
                onChange={handleOnChange}
                error={frmError[frm.name]}
              />
            ))}
            <div className="text-danger">
              <ul>
                {pwdErrors.length > 0 &&
                  pwdErrors.map((pwd) => <li key={pwd}>{pwd}</li>)}
              </ul>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="danger" onClick={handleClose}>
              Close
            </Button>
            {!spinner && (
              <Button
                type="submit"
                variant="success"
                disabled={pwdErrors.length > 0}
              >
                Update
              </Button>
            )}
            {spinner && <Spinner animation="border" variant="success" />}
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default EditPasword;
