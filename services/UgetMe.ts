import { BASE_API_URL } from "@/global";
import { getServerCookie } from "@/lib/server-cookie";
import { Data } from "@/types/UgetMe";
import axios from "axios";
import { Germania_One } from "next/font/google";
import { headers } from "next/headers";

type ResponseData = {
  status: boolean;
  message: string;
  data?: Data;
};

const GetMeApi = async (): Promise<ResponseData> => {
  try {
    const token = await getServerCookie("token");
    console.log(token);
    const response = await axios.get(`${BASE_API_URL}/customers/me`, {
      headers: {
        "Content-Type": "application/json",
        "app-key": "bf8c19c3a6beee1db1cbde1dce894fbf0f963be3",
        authorization: `Bearer ${token}`,
      },
    });
    const data = response.data;
    return {
      status: true,
      message: "Keren Kamu",
      data: data.data,
    };
  } catch (error) {
    return {
      status: false,
      message: "Failed",
    };
  }
};
export default GetMeApi;
