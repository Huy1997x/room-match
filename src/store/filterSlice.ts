import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FilterState {
  budget: number;
  locationQuery: string;
  notes: string;
  selectedAmenities: string[];
  rentalMode: 'private_room' | 'roommate' | null;
  // Advanced Select Region selections (Screenshot 7)
  city: string;
  district: string;
  ward: string;
  street: string;
}

const initialState: FilterState = {
  budget: 5000000,
  locationQuery: 'Quận 1, Quận 7...',
  notes: 'Tầng cao, có ban công, gần trạm xe buýt...',
  selectedAmenities: ['Cần máy lạnh', 'Có chỗ đậu xe'],
  rentalMode: 'private_room',
  city: 'TP. Hồ Chí Minh',
  district: 'Quận 1',
  ward: 'Phường Bến Nghé',
  street: ''
};

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setBudget(state, action: PayloadAction<number>) {
      state.budget = action.payload;
    },
    setLocationQuery(state, action: PayloadAction<string>) {
      state.locationQuery = action.payload;
    },
    setNotes(state, action: PayloadAction<string>) {
      state.notes = action.payload;
    },
    toggleAmenity(state, action: PayloadAction<string>) {
      const idx = state.selectedAmenities.indexOf(action.payload);
      if (idx !== -1) {
        state.selectedAmenities.splice(idx, 1);
      } else {
        state.selectedAmenities.push(action.payload);
      }
    },
    setRentalMode(state, action: PayloadAction<'private_room' | 'roommate' | null>) {
      state.rentalMode = action.payload;
    },
    setRegion(state, action: PayloadAction<Partial<Pick<FilterState, 'city' | 'district' | 'ward' | 'street'>>>) {
      return { ...state, ...action.payload };
    },
    resetFilters(state) {
      return { ...initialState };
    }
  }
});

export const {
  setBudget,
  setLocationQuery,
  setNotes,
  toggleAmenity,
  setRentalMode,
  setRegion,
  resetFilters
} = filterSlice.actions;

export default filterSlice.reducer;
