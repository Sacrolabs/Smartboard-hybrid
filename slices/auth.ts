import { createSlice } from '@reduxjs/toolkit'
import { fetchUserDetails } from '../middlewares/fetchUser'
import { AuthState } from '../types/user'

const initialState: AuthState = {
  user: null,
  error: null,
  isLoading: false
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUserState: (state, action) => {
      const { user } = action.payload
      state.user = user
    },
    deleteUserState: (state) => {
      state.user = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserDetails.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchUserDetails.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
      .addCase(fetchUserDetails.fulfilled, (state, action) => {
        state.isLoading = false
        if (action?.payload?.data[0]?.id) {
          const [fetchedUser] = action.payload.data
          state.user = fetchedUser
        } else if (
          action?.payload?.status === 401 ||
          action?.payload?.data?.message ===
            'Unauthorized: invalid JWT: unable to parse or verify signature, token has invalid claims: token is expired'
        ) {
          state.error = 'Session expired'
        } else {
          state.error = 'Something went wrong'
        }
      })
  }
})

export const { setUserState, deleteUserState } = authSlice.actions

export default authSlice.reducer

export const selectCurrentUser = (state: AuthState) => state.user
