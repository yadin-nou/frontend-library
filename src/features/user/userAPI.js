import processAPI from "../../axiosHelp/axiosConnected.js";
import { authHeaders } from "../authHeader/authHeader.js";

const userRouteLink = "/api/v1/users";
// const urlUser =
//   import.meta.env.VITE_SERVER_URL ||
//   "https://dxarrq58gv8t9.cloudfront.net" + userRouteLink;
const baseURL =
  import.meta.env.VITE_SERVER_URL || "https://dxarrq58gv8t9.cloudfront.net";
const urlUser = `${baseURL}${userRouteLink}`;
//const accessJWT = getSessionStorage("accessJWT");

export const updateUserAvataApi = async (data) => {
  const user = {
    method: "patch",
    url: urlUser + "/avatar",
    data,
    headers: authHeaders(),
  };
  const result = await processAPI(user);
  return result;
};
export const updateUserApi = async (data) => {
  const user = {
    method: "patch",
    url: urlUser + "/profile",
    data,
    headers: authHeaders({ "Content-Type": "application/json" }),
  };
  const result = await processAPI(user);
  return result;
};
export const updateUserPasswordApi = async (data) => {
  const user = {
    method: "patch",
    url: urlUser + "/change-pwd",
    data,
    headers: authHeaders({ "Content-Type": "application/json" }),
  };
  const result = await processAPI(user);
  return result;
};

export const getUserApi = async () => {
  const user = {
    method: "get",
    url: urlUser + "/profile",
    data: {},
    headers: authHeaders({ "Content-Type": "application/json" }),
  };
  const result = await processAPI(user);
  return result;
};

export const getAllUserApi = async () => {
  const user = {
    method: "get",
    url: urlUser + "/all",
    data: {},
    headers: authHeaders({ "Content-Type": "application/json" }),
  };
  const result = await processAPI(user);
  return result;
};

export const setUserStatusAPI = async (data) => {
  const user = {
    method: "PATCH",
    url: urlUser + "/status",
    data,
    headers: authHeaders({ "Content-Type": "application/json" }),
  };
  const result = await processAPI(user);
  return result;
};
