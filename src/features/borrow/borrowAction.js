import { toast } from "react-toastify";
import { getAllBorrowsApi, returnBookAPI } from "./borrowAPI";
import { setAllBorrow, setMyBorrow } from "./borrowSlice";

export const getAllBorrowsAction = (role) => async (dis) => {
  const pending = getAllBorrowsApi(role);
  toast.promise(pending, { pending: "Please wait..." });
  let result = await pending;
  if (result?.status === "error" && result.message?.includes("jwt expired")) {
    // toast[result?.status](result?.message);
    removeSessionStorage("accessJWT");
    await dis(autoLoginUser());
    result = await getAllBorrowsApi(role);
  }
  if (result?.status === "success") {
    role === "admin"
      ? await dis(setAllBorrow(result.payload))
      : await dis(setMyBorrow(result.payload));
    //toast[result?.status](result?.message);
  }

  return result;
};
// export const getAllBorrowsAction = (role) => async (dis) => {
//   const pending = getAllBorrowsApi(role);
//   toast.promise(pending, { pending: "Please wait..." });
//   const { status, message, payload } = await pending;
//   role === "admin" ? dis(setAllBorrow(payload)) : dis(setMyBorrow(payload));
// };
// export const returnBookAction = (data, role) => async (dis) => {
//   const pendingResult = returnBookAPI(data);
//   toast.promise(pendingResult, { pending: "Please wait...." });
//   const { status, message } = await pendingResult;
//   toast[status](message);
//   status === "success" && dis(getAllBorrowsAction(role));
// };
export const returnBookAction = (data, role) => async (dis) => {
  const pendingResult = returnBookAPI(data);
  toast.promise(pendingResult, { pending: "Please wait...." });
  let result = await pendingResult;
  if (result?.status === "error" && result.message?.includes("jwt expired")) {
    toast[result?.status](result?.message);
    removeSessionStorage("accessJWT");
    await dis(autoLoginUser());
    result = await dis(getAllBorrowsAction(role));
  }
  if (result?.status === "success") {
    await dis(getAllBorrowsAction(role));
    toast[result?.status](result?.message);
  }

  return result;
};
