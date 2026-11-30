import {
  Button,
  Container,
  Form,
  Modal,
  Placeholder,
  Spinner,
} from "react-bootstrap";
import FormTemplate from "../../components/FormTemplate";
import useFormHook from "../../hooks/useFormHook";
import { signupNewUserAPI } from "../../service/authAPI";
import { toast } from "react-toastify";
import useSpinner from "../../hooks/useSpinner";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import PageNotFound from "../not_found/PageNotFound";
import {
  getUserAction,
  updateUserAction,
} from "../../features/user/userAction";

const EditProfile = ({ show, handleClose }) => {
  const { formData, setFormData, handleOnChange, pwdErrors, setPwdErrors } =
    useFormHook({});
  const { user } = useSelector((state) => state.userInfo);
  const { spinner, setSpinner } = useSpinner(false);
  const dispatch = useDispatch();
  // const errorForm = {
  //   fName: "",
  //   lName: "",
  //   phone: "",
  // };
  // const [frmError, setFrmError] = useState(errorForm);
  const formSignup = [
    {
      type: "text",
      name: "fName",
      label: "First Name",
      required: true,
      placeholder: "First Name",
      value: formData.fName || "",
    },
    {
      type: "text",
      name: "lName",
      label: "Last Name",
      required: true,
      placeholder: "Last Name",
      value: formData.lName || "",
    },
    {
      type: "number",
      name: "phone",
      label: "Phone",
      required: true,
      placeholder: "0432xxxxxx",
      value: formData.phone || "",
    },
  ];
  const emptyForm = {
    fName: "",
    lName: "",
    phone: "",
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    //clear when passwor match
    const pendingResp = updateUserAction(formData);
    toast.promise(pendingResp, { pending: "Please wait..." });
    setSpinner(true);
    const result = await dispatch(pendingResp);
    //console.log(result, " Result");
    if (result?.status === "success") {
      setFormData(emptyForm);
      toast.success(result?.message);
      setSpinner(false);
      //  setPwdErrors([]);
      dispatch(getUserAction());
      handleClose();
    } else {
      toast.error("Invalid update user!");
      //handleClose();
    }

    // if (result?.status === "error") {
    //   if (result?.message.includes("fName")) {
    //     setFrmError({ ...frmError, fName: result.message, lName: "" });
    //   }
    //   if (result?.message.includes("lName")) {
    //     setFrmError(emptyForm);
    //     setFrmError({ ...frmError, lName: result.message, fName: "" });
    //   }

    //   toast.error(result?.message);
    //  setSpinner(false);
    // }
  };
  // console.log(pwdErrors.length);
  useEffect(() => {
    if (show && user) {
      setFormData({
        fName: user.fName || "",
        lName: user.lName || "",
        phone: user.phone || "",
      });
    }
  }, [show, user]);
  return (
    <div className="mt-5">
      <Modal show={show} onHide={handleClose}>
        <Form onSubmit={handleOnSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>Please Update your information:</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {formSignup.map((frm) => (
              <FormTemplate
                key={frm.name}
                {...frm}
                onChange={handleOnChange}
                // error={frmError[frm.name]}
              />
            ))}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="danger" onClick={handleClose}>
              Close
            </Button>
            {!spinner && (
              <Button type="submit" variant="success">
                Update
              </Button>
            )}
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default EditProfile;
