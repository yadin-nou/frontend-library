import { toast } from "react-toastify";
import { getAllBorrowsAction } from "../borrow/borrowAction";
import {
  deleteReviewAPI,
  getAllReviewAPI,
  insertReviewAPI,
  updateApprovedReviewAPI,
} from "./reviewAPI";
import { setAllReview } from "./reviewSlice";
import { autoLoginUser } from "../user/userAction";
import { useDispatch } from "react-redux";

export const insertReviewAction = (data, role) => async (dis) => {
  //console.log(data, "action");
  let result = await insertReviewAPI(data);
  if (result?.status === "error" && result.message?.includes("jwt expired")) {
    removeSessionStorage("accessJWT");
    await dis(autoLoginUser());
    //result = await insertReviewAPI(data);
    await dis(getAllBorrowsAction(role));
  }
  if (result?.status === "success") {
    await dis(getAllBorrowsAction(role));
  }
  return result;
};

export const getAllReviewAction = (isAdmin) => async (dis) => {
  try {
    const pending = getAllReviewAPI(isAdmin);

    toast.promise(pending, {
      pending: "Please wait...",
    });

    const result = await pending;

    //console.log("Get all reviews API:", result);

    if (result?.status === "success") {
      dis(setAllReview(result.payload));
    } else {
      dis(setAllReview(result.payload));
      console.log(result, "in Action");
    }

    return result;
  } catch (error) {
    console.error("Get reviews error:", error);
    throw error;
  }
};

export const deleteReviewAction = async (data) => {
  const pending = deleteReviewAPI(data);
  toast.promise(pending, { pending: "Please wait..." });
  const result = await pending;
  return result;
};

export const updateApproveReviewAction = async (data) => {
  let result = await updateApprovedReviewAPI(data);
  const dis = useDispatch();
  if (result?.status === "error" && result.message?.includes("jwt expired")) {
    removeSessionStorage("accessJWT");
    await dis(autoLoginUser());
    //result = await insertReviewAPI(data);
    result = await updateApprovedReviewAPI(data);
  }
  // toast.promise(pending, { pending: "Please wait..." });
  //const result = await pending;
  if (result?.status === "success") {
    await getAllReviewAction(role);
  }
  return result;
};
