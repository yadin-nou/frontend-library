import axios from "axios";

const processAPI = async ({ method, url, data, headers, params }) => {
  try {
    const response = await axios({ method, url, data, params, headers });
    // const defaultMessages = {
    //   post: "Created successfully",
    //   put: "Updated successfully",
    //   patch: "Updated successfully",
    //   delete: "Deleted successfully",
    // };
    // // 204 = success with no body
    // if (response.status === 204) {
    //   return {
    //     status: "success",
    //     message: defaultMessages[method?.toLowerCase()] || "Done successfully",
    //   };
    // }

    if (!response.data || typeof response.data !== "object") {
      //  console.log("UNEXPECTED:", method, url, response.status, response.data);
      return {
        status: "error",
        message: "Unexpected response from server. Please refresh.",
      };
    }
    console.log("status:", response.status);
    console.log("content-type:", response.headers["content-type"]);
    console.log("data:", response.data);
    return response.data;
  } catch (error) {
    console.error("Axios error:", error.response?.data || error.message);
    return {
      status: "error",
      message:
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message,
    };
  }
};

// const processAPI = async ({ method, url, data, headers, params }) => {
//   try {
//     // console.log(data, "axios");
//     const response = await axios({
//       method,
//       url,
//       data,
//       params,
//       headers,
//     });
//     return response.data;
//   } catch (error) {
//     //console.log(error);
//     const msg = error.response?.data || error.message;
//     return msg;
//     //check in the error respone, if error has response,
//     // response has data ,data has error, otherwise error.message
//     // message: error?.response?.data?.error || error.message,
//   }
// };

// //adming API
// export const addBook = async (data) => {
//   //console.log(data.importBook, " axios");
//   const book = {
//     method: "post",
//     url: urlAdmin + "/addbook",
//     data,
//     headers: {
//       "Content-Type": "application/json",
//     },
//   };
//   return processAPI(book);
// };

// export const getAllBooks = async (filter = {}) => {
//   //console.log(data.importBook, " axios");
//   const book = {
//     method: "get",
//     url: urlAdmin + "/book",
//     params: filter,
//   };
//   return processAPI(book);
// };
// export const deleteBook = async (data) => {
//   const book = {
//     method: "delete",
//     url: urlAdmin + "/",
//     data,
//   };
//   return processAPI(book);
// };
// export const updateBook = async (data) => {
//   console.log(data);
//   const book = {
//     method: "patch",
//     url: urlAdmin + "/",
//     data,
//   };
//   return processAPI(book);
// };

export default processAPI;
