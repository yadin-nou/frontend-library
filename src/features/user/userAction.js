import { toast } from "react-toastify";
import {
  getLocalStorage,
  getSessionStorage,
  removeLocalStorage,
  removeSessionStorage,
  setSessionStorage,
} from "../../localStorage/storage.js";
import { getNewAccessJWTAPI } from "../../service/authAPI.js";
import {
  getAllUserApi,
  getUserApi,
  setUserStatusAPI,
  updateUserApi,
  updateUserAvataApi,
  updateUserPasswordApi,
} from "./userAPI.js";
import { setAllUsers, setUser } from "./userSlice.js";

export const updateUserAvataAction = (data) => async (dis) => {
  //console.log(data);
  let result = await updateUserAvataApi(data);
  if (result?.status === "error" && result.message?.includes("jwt expired")) {
    removeSessionStorage("accessJWT");
    await dis(autoLoginUser());
    result = await updateUserAvataApi(data);
  }
  if (result?.status === "success") {
    dis(setUser(result.payload));
  }
  console.log(result);
  return result;
};

export const updateUserAction = (data) => async (dis) => {
  // console.log(data);
  let user = await updateUserApi(data);

  if (user?.status === "error" && user.message?.includes("jwt expired")) {
    removeSessionStorage("accessJWT");
    await dis(autoLoginUser());
    user = await updateUserApi(data);
  }
  if (user?.status === "success") {
    dis(setUser(user.payload));
  }
  return user;
};
export const updateUserPasswordAction = (data) => async (dis) => {
  let user = await updateUserPasswordApi(data);
  //user?.status === "success" && dis(setUser(user.payload));
  if (user?.status === "error" && user.message?.includes("jwt expired")) {
    //removeSessionStorage("accessJWT");
    //await dis(autoLoginUser());
    user = await updateUserPasswordApi(data);
  }
  if (user?.status === "success") {
    dis(setUser(user.payload));
  }
  return user;
};

export const getUserAction = () => async (dis) => {
  let user = await getUserApi();
  // console.log(user.payload);
  //user?.status === "success" && dis(setUser(user.payload));
  if (user?.status === "error" && user.message?.includes("jwt expired")) {
    //  console.log(user, "jwt eeex");
    removeSessionStorage("accessJWT");
    await dis(autoLoginUser());
    user = getUserApi();
  }
  if (user?.status === "success") {
    dis(setUser(user.payload));
  }
  return user;
};
export const getAllUserAction = () => async (dis) => {
  let user = await getAllUserApi();
  //user?.status === "success" && dis(setAllUsers(user.payload));
  if (user?.status === "error" && user.message?.includes("jwt expired")) {
    removeSessionStorage("accessJWT");
    await dis(autoLoginUser());
    user = await getAllUserApi();
  }
  if (user?.status === "success") {
    dis(setAllUsers(user.payload));
  }
  return user;
};
export const setUserStatusAction = (data) => async (dis) => {
  let user = await setUserStatusAPI(data);
  if (user?.status === "error" && user.message?.includes("jwt expired")) {
    removeSessionStorage("accessJWT");
    await dis(autoLoginUser());
    user = await setUserStatusAPI(data);
    return;
  }
  toast.success(user.message);

  return user;
};

// auto login user execute when redux empty by refresh page
export const autoLoginUser = () => async (dis) => {
  // when refesh page accessJWT execute
  const accessJWT = getSessionStorage("accessJWT");
  if (accessJWT) {
    // console.log("accessJWT", accessJWT);
    dis(getUserAction());
    return;
  }
  // This refreshJWT execute when user open new tab or direct url
  //OR accessJWT expired
  const refreshJWT = getLocalStorage("refreshJWT");
  if (refreshJWT) {
    //get accessJWT from browser and set in the sessionStorage
    const { payload } = await getNewAccessJWTAPI(refreshJWT);
    // console.log(payload, "new tab");
    if (payload) {
      //when accessJWT avairable on browser ,dispatch will call getUserAction again to update redux store
      setSessionStorage(payload);
      dis(getUserAction());
    } else {
      //console.log(payload, "refreshJWT");
      removeLocalStorage("refreshJWT");
      removeSessionStorage("accessJWT");
    }
  }
};
