import { apiClient } from "./client";

export const postApi = {
    searchPost: (params) => apiClient.get("/posts/search", {params}),

    createpost: (data) => apiClient.post("/posts/createPost", data),

    updatePost: (data) => apiClient.put("/posts/updatePost", data)
}