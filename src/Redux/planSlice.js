import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedPlan: JSON.parse(localStorage.getItem('selectedPlan')) || null,
};

const planSlice = createSlice({
  name: 'plan',
  initialState,
  reducers: {
    setSelectedPlan: (state, action) => {
      state.selectedPlan = action.payload;
      localStorage.setItem('selectedPlan', JSON.stringify(action.payload));
    },
    clearSelectedPlan: (state) => {
      state.selectedPlan = null;
      localStorage.removeItem('selectedPlan');
    },

  },
});

export const { setSelectedPlan, clearSelectedPlan } = planSlice.actions;

export default planSlice.reducer;
