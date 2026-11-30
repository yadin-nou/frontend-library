import { Button, Form, Modal, Spinner } from "react-bootstrap";
import FormTemplate from "../../components/FormTemplate";
import useFormHook from "../../hooks/useFormHook";
import { toast } from "react-toastify";
import useSpinner from "../../hooks/useSpinner";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getUserAction,
  updateUserAvataAction,
  updateUserPasswordAction,
} from "../../features/user/userAction";
import { useEffect } from "react";

const ChangeAvata = ({ showAvata, setShowAvata }) => {
  const { formData, setFormData, handleOnChange } = useFormHook({});

  const { user } = useSelector((state) => state.userInfo);
  const { spinner, setSpinner } = useSpinner(false);
  const dispatch = useDispatch();

  const formSignup = [
    {
      type: "file",
      label: "Upload Image",
      required: true,
      name: "image",
      multiple: false,
      accept: "image/*",
    },
  ];
  const emptyForm = {
    image: "",
  };
  const handleClose = () => {
    setShowAvata(false);
    setFormData(emptyForm);
  };
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    //clear when passwor match
    const { image, ...data } = formData; //copy from formData except image
    //console.log(data);
    const form = new FormData();
    for (const key in data) {
      form.append(key, data[key]);
    }
    const imgs = e.target.image.files[0];
    form.append("image", imgs);
    const pendingResp = dispatch(updateUserAvataAction(form));
    toast.promise(pendingResp, { pending: "Please wait..." });
    setSpinner(true);
    const result = await pendingResp;
    //console.log(result, " Result");
    if (result?.status === "success") {
      setFormData(emptyForm);
      toast.success(result?.message);
      setSpinner(false);
      // setPwdErrors([]);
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
      <Modal show={showAvata} onHide={handleClose}>
        <Form onSubmit={handleOnSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>Upload your picture profile!</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {formSignup.map((frm) => (
              <FormTemplate key={frm.name} {...frm} onChange={handleOnChange} />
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
            {spinner && <Spinner animation="border" variant="success" />}
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ChangeAvata;
