import { useMutation } from "@tanstack/react-query";
import { postApi } from "../../../api/post";
import toast from "react-hot-toast";

export const useCreatePostApi = () => {
  return useMutation({
    mutationFn: postApi.createpost,
    onSuccess: (data, variables) => {
      if (variables?.status === "PUBLISHED") {
        toast.success("Successfully published!");
      }
    },
    onError: (error, variables) => {
      if (variables?.status === "PUBLISHED") {
        toast.error(error?.response?.data?.message || "Failed to publish");
      } else {
        console.error("Draft create failed:", error);
      }
    },
  });
};


export const useUpdatePostApi = () => {
  return useMutation({
    mutationFn: postApi.updatePost,
    onSuccess: (data, variables) => {
      if (variables?.status === "PUBLISHED") {
        toast.success("Successfully published!");

      }
    },
    onError: (error, variables) => {
      if (variables?.status === "PUBLISHED") {
        toast.error(error?.response?.data?.message || "Failed to publish");
      } else {
        console.error("Draft update failed:", error);
      }
    },
  });
};