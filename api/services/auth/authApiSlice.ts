import { setAuth } from "@/api/features/authSlice";
import { User } from "@/types/user";
import { apiSlice } from "../apiSlice";

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    signin: builder.mutation({
      query: ({ identifier, password }) => ({
        url: "/auth/signin",
        method: "POST",
        body: { identifier, password },
      }),
    }),
    refresh: builder.query({
      query: () => ({
        url: "/auth/refresh",
        method: "POST",
        credentials: "include",
      }),
    }),
    getUser: builder.query<User, void>({
      query: () => ({
        url: "/users/me",
        method: "GET",
        credentials: "include",
      }),
    }),

    signup: builder.mutation({
      query: ({ email, password, firstName, lastName }) => ({
        url: "/auth/signup",
        method: "POST",
        body: { email, password, firstName, lastName },
      }),
    }),
    signout: builder.mutation({
      query: () => ({
        url: "/auth/signout",
        method: "POST",
      }),
    }),

    forgotPassword: builder.mutation({
      query: ({ email }) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: { email },
      }),
    }),
    resetPassword: builder.mutation({
      query: ({ tokenParam, password }) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: { token: tokenParam, newPassword: password },
      }),
    }),
    editUser: builder.mutation({
      query: (data) => ({
        url: "/users",
        method: "PATCH",
        body: data,
      }),
      async onQueryStarted(data, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          authApiSlice.util.updateQueryData("getUser", undefined, (draft) => {
            Object.assign(draft, data);
          })
        );
        try {
          const { data: response } = await queryFulfilled;
          dispatch(setAuth(response.user ?? response));
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const {
  useSigninMutation,
  useRefreshQuery,
  useGetUserQuery,
  useSignupMutation,
  useSignoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,

  useEditUserMutation,
} = authApiSlice;
