import { baseApi } from "@/redux/api/baseApi";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminDashboard: builder.query({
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
    updateCustomer: builder.mutation({
      query: ({ userId, ...body }) => ({
        url: `/users/${userId}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["User", "Dashboard"],
    }),
    changeCustomerStatus: builder.mutation({
      query: ({ userId, status, reason }) => ({
        url: `/users/${userId}/status`,
        method: "PATCH",
        body: { status, reason: reason || undefined },
      }),
      invalidatesTags: ["User", "Account", "Dashboard"],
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
    changeAccountStatus: builder.mutation({
      query: ({ accountId, status, reason }) => ({
        url: `/accounts/${accountId}/status`,
        method: "PATCH",
        body: { status, reason: reason || undefined },
      }),
      invalidatesTags: ["Account", "Dashboard"],
    }),
    updateAccount: builder.mutation({
      query: ({ accountId, ...body }) => ({
        url: `/accounts/${accountId}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Account", "Dashboard"],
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
    getReceipt: builder.query({
      query: (transactionId) =>
        `/transactions/history/${transactionId}/receipt`,
    }),
    getLoans: builder.query({
      query: (params = {}) => ({ url: "/loans", params }),
      providesTags: ["Loan"],
    }),
    decideLoan: builder.mutation({
      query: ({ loanId, ...body }) => ({
        url: `/loans/applications/${loanId}/decision`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Loan", "Account", "Transaction", "Dashboard"],
    }),
    getAuditLogs: builder.query({
      query: (params = {}) => ({ url: "/admin/audit", params }),
      providesTags: ["Audit"],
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
  useGetAdminDashboardQuery,
  useGetCustomersQuery,
  useGetCustomerQuery,
  useUpdateCustomerMutation,
  useChangeCustomerStatusMutation,
  useGetAccountsQuery,
  useGetAccountQuery,
  useCreateAccountMutation,
  useChangeAccountStatusMutation,
  useUpdateAccountMutation,
  useGetTransactionsQuery,
  useGetTransactionQuery,
  useGetReceiptQuery,
  useGetLoansQuery,
  useDecideLoanMutation,
  useGetAuditLogsQuery,
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
} = adminApi;
