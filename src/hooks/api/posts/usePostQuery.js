import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "../../../utils/queryKeys"
import { postApi } from "../../../api/post"

export const usePostSearchApi = (search) => {
  return useQuery({
    queryKey: queryKeys.post.list({ title: search }),
    queryFn: () => postApi.searchPost({ title: search }),
    enabled: !!search,
    retry: 1
  });
};
