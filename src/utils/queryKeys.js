export const queryKeys = {
  auth: {
    all: ['auth'],
    profile: () => [...queryKeys.auth.all, 'profile'],
    session: () => [...queryKeys.auth.all, 'session'],
    otp: (email) => [...queryKeys.auth.all, 'otp', email],
  },
  post: {
    all: ['post'],
    lists: () => [...queryKeys.post.all, 'list'],
    list: (filters) => [...queryKeys.post.lists(), filters],
    details: () => [...queryKeys.post.all, 'detail'],
    detail: (id) => [...queryKeys.post.details(), id],
  }
};