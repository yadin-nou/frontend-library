import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useState } from "react";
import EditProfile from "./EditProfile";
import EditPassword from "./EditPassword";
import ChangeAvata from "./ChangeAvata";
const Field = ({ label, children }) => (
  <div className="d-flex flex-column flex-sm-row py-2 border-bottom pb-4">
    <div className="text-muted fw-semibold textShow">{label}</div>

    <div className="flex-grow-1 text-break">{children}</div>
  </div>
);

const UserProfile = ({ user }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [isEditPWD, setIsEditPWD] = useState(false);
  const [isEditAvata, setIsEditAvata] = useState(false);
  const [show, setShow] = useState(false);
  const [showPWD, setShowPWD] = useState(false);
  const [showAvata, setShowAvata] = useState(false);
  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);
  if (!user) return null;
  // const initials = `${user.fName?.[0] || ""}${user.lName?.[0] || ""}`;
  const imgPath = import.meta.env.VITE_SERVER_URL + "/images/";
  const formatDate = (date) => {
    return date
      ? new Date(date).toLocaleDateString("en-AU", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : "-";
  };
  const handleEditUser = () => {
    //alert("This function not working yet?");
    setIsEdit(true);
    setShow(true);
  };
  const handleEidtPassword = () => {
    setIsEditPWD(true);
    setShowPWD(true);
  };
  const handleAvata = () => {
    setIsEditAvata(true);
    setShowAvata(true);
  };
  return (
    <>
      <Card className="mx-auto" style={{ maxWidth: 800 }}>
        <Card.Body>
          <div className="position-relative rounded-circle d-flex  align-items-center gap-3 mb-2">
            <img
              className="avatar cursor-pointer"
              src={
                user?.avatar
                  ? imgPath + user?.avatar.split("/")[2]
                  : "https://via.placeholder.com/90"
              }
              alt="User avatar"
              onClick={handleAvata}
              style={{ width: "120px", height: "150px" }}
            />
            <span
              className="position-absolute  rounded-circle text-center text-white small cursor-pointer"
              style={{
                background: "rgba(0, 0, 0, 0.12)",
                padding: "2px 0",
                left: "45px",
                bottom: "6px",
              }}
              onClick={handleAvata}
            >
              Edit
            </span>
            <div>
              <h4 className="mb-0">
                {user.fName} {user.lName}
              </h4>
              <small className="text-muted">{user.role}</small>
            </div>
          </div>

          <Field label="First name">{user.fName}</Field>
          <Field label="Last name">{user.lName}</Field>
          <Field label="Phone">{user.phone || "-"}</Field>
          <Field label="Email">{user.email}</Field>
          <Field label="Member since">{formatDate(user.createdAt)}</Field>
          <Field label="Password">
            <span className="me-2">••••••••</span>
            <span
              className="cursor-pointer pwd-hover"
              onClick={handleEidtPassword}
            >
              Change
            </span>
          </Field>
        </Card.Body>
        <div className="p-3">
          <Button variant="success" onClick={handleEditUser}>
            Edit
          </Button>
        </div>
      </Card>
      {isEdit && <EditProfile show={show} handleClose={handleClose} />}
      {isEditPWD && <EditPassword showPWD={showPWD} setShowPWD={setShowPWD} />}
      {isEditAvata && (
        <ChangeAvata showAvata={showAvata} setShowAvata={setShowAvata} />
      )}
    </>
  );
};

export default UserProfile;
