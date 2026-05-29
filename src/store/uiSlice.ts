import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type TabType = 'home' | 'explore' | 'matches' | 'notifications' | 'profile';

interface ToastState {
  message: string;
  type: 'success' | 'info' | 'error';
}

export interface DialogState {
  title: string;
  contentPopup: string;
  buttonLeft: string;
  buttonRight: string;
}

interface UiState {
  activeTab: TabType;
  selectedRoomIdForDetail: string | null;
  showFilters: boolean;
  isOnboarding: boolean; // Starts at welcome onboarding sequence (Screens 2/3)
  userLoggedIn: boolean; // True after clicking login button
  activeSubView: 'welcome' | 'questionnaire' | 'region_selector' | 'main' | 'chat_room' | 'booking_success' | 'edit_profile';
  toast: ToastState | null;
  mapViewActive: boolean; // Mocks switching between List/Swipe and Map View
  dialog: DialogState | null; // Dialog modal for alerts and notices
}

const initialState: UiState = {
  activeTab: 'home',
  selectedRoomIdForDetail: null,
  showFilters: false,
  isOnboarding: true, // Let them experience the Welcome page (Screen 2) first
  userLoggedIn: false, // Start at login
  activeSubView: 'welcome',
  toast: null,
  mapViewActive: false,
  dialog: null
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTab(state, action: PayloadAction<TabType>) {
      state.activeTab = action.payload;
      state.activeSubView = 'main'; // Reset back to tab main standard page
      state.selectedRoomIdForDetail = null;
    },
    setSelectedRoomIdForDetail(state, action: PayloadAction<string | null>) {
      state.selectedRoomIdForDetail = action.payload;
    },
    setShowFilters(state, action: PayloadAction<boolean>) {
      state.showFilters = action.payload;
    },
    loginUser(state) {
      state.userLoggedIn = true;
      state.activeSubView = 'questionnaire'; // Prompt search questionnaire next (Screen 3)
    },
    skipOnboarding(state) {
      state.isOnboarding = false;
      state.userLoggedIn = true;
      state.activeSubView = 'main';
    },
    completeQuestionnaire(state) {
      state.isOnboarding = false;
      state.activeSubView = 'main';
      state.activeTab = 'home';
    },
    setSubView(state, action: PayloadAction<UiState['activeSubView']>) {
      state.activeSubView = action.payload;
    },
    toggleMapView(state) {
      state.mapViewActive = !state.mapViewActive;
    },
    showToast(state, action: PayloadAction<ToastState | null>) {
      state.toast = action.payload;
    },
    hideToast(state) {
      state.toast = null;
    },
    handleDialogContent(state, action: PayloadAction<DialogState | null>) {
      state.dialog = action.payload;
    },
    resetAppState(state) {
      state.activeTab = 'home';
      state.selectedRoomIdForDetail = null;
      state.showFilters = false;
      state.isOnboarding = true;
      state.userLoggedIn = false;
      state.activeSubView = 'welcome';
      state.toast = null;
      state.mapViewActive = false;
      state.dialog = null;
    },
    logOutUser(state) {
      state.userLoggedIn = false;
      state.isOnboarding = true;
      state.activeSubView = 'welcome';
      state.activeTab = 'home';
      state.dialog = null;
    }
  }
});

export const {
  setActiveTab,
  setSelectedRoomIdForDetail,
  setShowFilters,
  loginUser,
  skipOnboarding,
  completeQuestionnaire,
  setSubView,
  toggleMapView,
  showToast,
  hideToast,
  handleDialogContent,
  resetAppState,
  logOutUser
} = uiSlice.actions;


export default uiSlice.reducer;
