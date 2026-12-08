import axios from "axios";
const API = axios.create({
  // baseURL: "https://zylomart-3bzq.onrender.com/api",
  baseURL: "https://zylomart-3bzq.onrender.com/api",
});

export const sendMessage = async (messages) => {
  const { data } = await API.post("/ai/chat", {
    messages,
  });

  return data;
};
