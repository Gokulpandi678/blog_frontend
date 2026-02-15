export const queryKeys = {
  auth: {
    all: ['auth'],
    profile: () => [...queryKeys.auth.all, 'profile'],
    session: () => [...queryKeys.auth.all, 'session'],
    otp: (email) => [...queryKeys.auth.all, 'otp', email],
  },
};