import { baseApi } from "@/redux/api/baseApi";

export const staffApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStaffDashboard: builder.query({
      query: () => "/dashboard",
      providesTags: ["Dashboard", "User", "Account", "Transaction", "Loan"],
    }),
    getCustomers: builder.query({
      query: (params = {}) => ({ url: "/users", params }),
      providesTags: ["User"],
    }),
    getCustomer: builder.query({
      query: (userId) => `/users/${userId}`,
      providesTags: (_result, _error, userId) => [
        { type: "User", id: userId },
      ],
    }),
    registerCustomer: builder.mutation({
      query: (body) => ({ url: "/users", method: "POST", body }),
      invalidatesTags: ["User", "Dashboard"],
    }),
    verifyCustomer: builder.mutation({
      query: (userId) => ({
        url: `/users/${userId}/verify`,
        method: "POST",
      }),
      invalidatesTags: ["User", "Dashboard"],
    }),
    getAccounts: builder.query({
      query: (params = {}) => ({ url: "/accounts", params }),
      providesTags: ["Account"],
    }),
    getAccount: builder.query({
      query: (accountId) => `/accounts/${accountId}`,
      providesTags: (_result, _error, accountId) => [
        { type: "Account", id: accountId },
      ],
    }),
    createAccount: builder.mutation({
      query: (body) => ({ url: "/accounts", method: "POST", body }),
      invalidatesTags: ["Account", "User", "Dashboard"],
    }),
    getTransactions: builder.query({
      query: (params = {}) => ({ url: "/transactions/history", params }),
      providesTags: ["Transaction"],
    }),
    getTransaction: builder.query({
      query: (transactionId) => `/transactions/history/${transactionId}`,
      providesTags: (_result, _error, transactionId) => [
        { type: "Transaction", id: transactionId },
      ],
    }),
    getLoans: builder.query({
      query: (params = {}) => ({ url: "/loans", params }),
      providesTags: ["Loan"],
    }),
    forwardLoan: builder.mutation({
      query: ({ loanId, staffNote }) => ({
        url: `/loans/applications/${loanId}/forward`,
        method: "PATCH",
        body: { staffNote },
      }),
      invalidatesTags: ["Loan", "Dashboard"],
    }),
    getNotifications: builder.query({
      query: (params = {}) => ({ url: "/notifications", params }),
      providesTags: ["Notification"],
    }),
    markNotificationRead: builder.mutation({
      query: (notificationId) => ({
        url: `/notifications/${notificationId}/read`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const {
  useGetStaffDashboardQuery,
  useGetCustomersQuery,
  useGetCustomerQuery,
  useRegisterCustomerMutation,
  useVerifyCustomerMutation,
  useGetAccountsQuery,
  useGetAccountQuery,
  useCreateAccountMutation,
  useGetTransactionsQuery,
  useGetTransactionQuery,
  useGetLoansQuery,
  useForwardLoanMutation,
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
} = staffApi;
