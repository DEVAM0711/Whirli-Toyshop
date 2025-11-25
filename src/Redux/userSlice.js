import { createSlice } from "@reduxjs/toolkit";
const savedUser = JSON.parse(localStorage.getItem("user"));
const initialState = savedUser || {
  firstName: "",
  email: "",
  password: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    saveUserDetails: (state, action) => {
      const { firstName, email, password } = action.payload;

      const newState = {
        firstName,
        email,
        password,
      };

      localStorage.setItem("user", JSON.stringify(newState));
      return newState;
    },

    clearUserDetails: () => {
      localStorage.removeItem("user");
      return {
        firstName: "",
        email: "",
        password: "",
      };
    },
  },
});

export const { saveUserDetails, clearUserDetails } = userSlice.actions;
export default userSlice.reducer;
