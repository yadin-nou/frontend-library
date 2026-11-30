import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useState } from "react";
import EditProfile from "./EditProfile";
const Field = ({ label, children }) => (
  <div className="d-flex flex-column flex-sm-row py-2 border-bottom pb-4">
    <div className="text-muted fw-semibold textShow">{label}</div>

    <div className="flex-grow-1 text-break">{children}</div>
  </div>
);

const UserProfile = ({ user, changePasswordPath = "/forget-password" }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);
  if (!user) return null;
  // const initials = `${user.fName?.[0] || ""}${user.lName?.[0] || ""}`;

  const formatDate = (date) => {
    return date
      ? new Date(date).toLocaleDateString("en-AU", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })
      : "-";
  };
  const handleEdit = () => {
    //alert("This function not working yet?");
    setIsEdit(true);
    setShow(true);
  };
  return (
    <>
      <Card className="mx-auto" style={{ maxWidth: 800 }}>
        <Card.Body>
          <div className="d-flex  align-items-center gap-3 mb-2">
            <img
              className="avatar"
              src="https://via.placeholder.com/90"
              alt="User avatar"
            />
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
            <Link to={changePasswordPath}>Change</Link>
          </Field>
        </Card.Body>
        <div className="p-3">
          <Button variant="success" onClick={handleEdit}>
            Edit
          </Button>
        </div>
      </Card>
      {isEdit && <EditProfile show={show} handleClose={handleClose} />}
    </>
  );
};

export default UserProfile;
