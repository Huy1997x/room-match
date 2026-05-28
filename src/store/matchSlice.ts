import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MatchRecord, ChatMessage } from '../types';
import { mockRooms } from '../data/mockRooms';

interface MatchState {
  matches: MatchRecord[];
  activeConversationId: string | null;
  chatLogs: Record<string, ChatMessage[]>;
}

// Preset matching dates and statuses matching Screen 1 (Lịch sử Match)
const initialMatches: MatchRecord[] = [
  {
    id: 'match_1',
    room: mockRooms[0], // Room 1: Studio Quận 1
    matchedAt: '14/10/2023',
    status: 'connected',
    lastMessage: 'Thật tuyệt khi nghe vậy. Mình từng gặp vấn đề với bạn ở cùng...'
  },
  {
    id: 'match_2',
    room: mockRooms[1], // Room 2: Luxury Room Bình Thạnh
    matchedAt: '12/10/2023',
    status: 'pending',
    lastMessage: 'Đang chờ chủ nhà xác nhận yêu cầu...'
  },
  {
    id: 'match_3',
    room: mockRooms[2], // Room 3: Scenic Valley Q.7
    matchedAt: '08/10/2023',
    status: 'connected',
    lastMessage: 'Xin chào, bạn có muốn đặt lịch xem căn hộ không?'
  }
];

// Initial dialogue matching Screen 8 (Trò chuyện)
const initialChatLogs: Record<string, ChatMessage[]> = {
  room_1: [
    {
      id: 'm1',
      senderId: 'landlord',
      text: 'Chào bạn! Mình thấy bạn đang quan tâm đến căn hộ Studio Quận 1.',
      timestamp: '10:45 SA'
    },
    {
      id: 'm2',
      senderId: 'landlord',
      text: 'Mình đang tìm một người ở cùng yên tĩnh và tôn trọng không gian chung. Bạn thấy mình có phù hợp không?',
      timestamp: '10:46 SA'
    },
    {
      id: 'm3',
      senderId: 'user',
      text: 'Chắc chắn rồi! Mình làm việc tại nhà hầu hết các ngày nhưng rất gọn gàng và thích không gian yên bình.',
      timestamp: '10:48 SA'
    },
    {
      id: 'm4',
      senderId: 'landlord',
      text: 'Thật tuyệt khi nghe vậy. Mình từng gặp vấn đề với bạn ở cùng ồn ào trước đây, nên sự yên tĩnh là ưu tiên hàng đầu của mình.',
      timestamp: '10:49 SA'
    }
  ],
  room_3: [
    {
      id: 'm3_1',
      senderId: 'landlord',
      text: 'Xin chào! Căn hộ Scenic Valley Q.7 của mình vẫn đang trống lầu 12. Không biết bạn muốn chuyển vào khi nào?',
      timestamp: 'Hôm qua'
    }
  ]
};

const matchSlice = createSlice({
  name: 'matches',
  initialState: {
    matches: initialMatches,
    activeConversationId: null,
    chatLogs: initialChatLogs
  } as MatchState,
  reducers: {
    addMatch(state, action: PayloadAction<MatchRecord>) {
      // Avoid duplicate matches
      const exists = state.matches.some(m => m.room.id === action.payload.room.id);
      if (!exists) {
        state.matches.unshift(action.payload);
      }
    },
    updateMatchStatus(state, action: PayloadAction<{ roomId: string; status: 'connected' | 'pending' }>) {
      const match = state.matches.find(m => m.room.id === action.payload.roomId);
      if (match) {
        match.status = action.payload.status;
      }
    },
    setActiveConversation(state, action: PayloadAction<string | null>) {
      state.activeConversationId = action.payload;
    },
    sendMessage(state, action: PayloadAction<{ roomId: string; message: ChatMessage }>) {
      const { roomId, message } = action.payload;
      if (!state.chatLogs[roomId]) {
        state.chatLogs[roomId] = [];
      }
      state.chatLogs[roomId].push(message);

      // Update match list preview lastMessage as well
      const match = state.matches.find(m => m.room.id === roomId);
      if (match) {
        match.lastMessage = message.text;
      }
    }
  }
});

export const { addMatch, updateMatchStatus, setActiveConversation, sendMessage } = matchSlice.actions;
export default matchSlice.reducer;
