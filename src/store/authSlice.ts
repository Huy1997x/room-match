import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserProfile, Room } from '../types';
import { mockRooms } from '../data/mockRooms';

interface AuthState {
  user: UserProfile;
  savedRoomIds: string[];
  myListings: Room[];
}

const initialUser: UserProfile = {
  id: 'user_A',
  name: 'Nguyễn Văn A',
  phone: '090 123 4567',
  email: 'nguyenvana@example.com',
  bio: 'Tìm kiếm bạn cùng phòng sạch sẽ, ngăn nắp tại khu vực Quận 1. Đam mê đọc sách và chạy bộ.',
  avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=150&h=150&q=80', // handsome avatar matching Vietnamese user
  verified: true,
  budget: 7500000,
  locationPref: 'Quận 1, Quận 7',
  amenitiesPref: ['Cần máy lạnh', 'Có chỗ đậu xe', 'Cho nuôi thú cưng'],
  rentalType: 'private_room',
  tags: ['Sạch sẽ', 'Dậy sớm', 'Yêu thú cưng'],
  matchScore: 85
};

// Initial state loads Room 4 as "Tin đăng của tôi" (Screenshot 9)
const initialState: AuthState = {
  user: initialUser,
  savedRoomIds: ['room_1', 'room_3'],
  myListings: [mockRooms[3]] // Room 4 from list: Căn hộ Studio cao cấp - Quận 1
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateProfile(state, action: PayloadAction<Partial<UserProfile>>) {
      state.user = { ...state.user, ...action.payload };
    },
    toggleFavorite(state, action: PayloadAction<string>) {
      const idx = state.savedRoomIds.indexOf(action.payload);
      if (idx !== -1) {
        state.savedRoomIds.splice(idx, 1);
      } else {
        state.savedRoomIds.push(action.payload);
      }
    },
    addMyListing(state, action: PayloadAction<Room>) {
      state.myListings.unshift(action.payload);
    },
    updateMyListing(state, action: PayloadAction<Room>) {
      const index = state.myListings.findIndex(r => r.id === action.payload.id);
      if (index !== -1) {
        state.myListings[index] = action.payload;
      }
    }
  }
});

export const { updateProfile, toggleFavorite, addMyListing, updateMyListing } = authSlice.actions;
export default authSlice.reducer;
