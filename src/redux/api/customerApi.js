import { baseApi } from "@/redux/api/baseApi";

export const customerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.query({
      query: () => "/dashboard",
      providesTags: ["Dashboard", "Account", "Transaction", "Loan"],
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
    transfer: builder.mutation({
      query: (body) => ({ url: "/transactions/transfer", method: "POST", body }),
      invalidatesTags: ["Account", "Transaction", "Dashboard"],
    }),
    submitDeposit: builder.mutation({
      query: (body) => ({
        url: "/deposits/requests",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Dashboard", "Account", "Notification"],
    }),
    submitWithdrawal: builder.mutation({
      query: (body) => ({
        url: "/withdrawals/requests",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Dashboard", "Account", "Notification"],
    }),
    getLoans: builder.query({
      query: (params = {}) => ({ url: "/loans", params }),
      providesTags: ["Loan"],
    }),
    applyLoan: builder.mutation({
      query: (body) => ({
        url: "/loans/applications",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Loan", "Dashboard"],
    }),
    repayLoan: builder.mutation({
      query: ({ loanId, ...body }) => ({
        url: `/loans/${loanId}/repayments`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Loan", "Account", "Transaction", "Dashboard"],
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
  useGetDashboardQuery,
  useGetAccountsQuery,
  useGetAccountQuery,
  useCreateAccountMutation,
  useGetTransactionsQuery,
  useGetTransactionQuery,
  useGetReceiptQuery,
  useTransferMutation,
  useSubmitDepositMutation,
  useSubmitWithdrawalMutation,
  useGetLoansQuery,
  useApplyLoanMutation,
  useRepayLoanMutation,
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
} = customerApi;
