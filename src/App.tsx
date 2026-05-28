import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from './store';
import { hideToast, TabType, setSubView, setActiveTab } from './store/uiSlice';
import { 
  ShieldCheck, 
  PartyPopper 
} from 'lucide-react';

// Components
import Header from './components/Header';
import BottomNav from './components/BottomNav';

// Views
import WelcomeView from './views/WelcomeView';
import QuestionnaireView from './views/QuestionnaireView';
import HomeFeedView from './views/HomeFeedView';
import RoomDetailView from './views/RoomDetailView';
import BookingSuccessView from './views/BookingSuccessView';
import ExploreView from './views/ExploreView';
import MatchesView from './views/MatchesView';
import NotificationsView from './views/NotificationsView';
import ChatView from './views/ChatView';
import ProfileView from './views/ProfileView';
import EditProfileView from './views/EditProfileView';

export default function App() {
  const dispatch = useDispatch();
  const { 
    activeTab, 
    activeSubView, 
    selectedRoomIdForDetail, 
    toast 
  } = useSelector((state: RootState) => state.ui);

  // Auto-expire toasts after 3 seconds
  useEffect(() => {
    if (toast?.message) {
      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast?.message, dispatch]);

  const showBottomNav = 
    activeSubView !== 'welcome' && 
    activeSubView !== 'questionnaire' &&
    activeSubView !== 'chat_room' &&
    selectedRoomIdForDetail === null;

  return (
    <div className="appMobileContainer" id="roommatch-app-root">
      <div className="appScreen">
        {/* Header (Only shown if user completed basic guest landing) */}
        {activeTab !== 'explore' && activeTab !== 'notifications' && activeTab !== 'matches' && activeSubView !== 'edit_profile' && activeSubView !== 'questionnaire' && activeSubView !== 'chat_room' && selectedRoomIdForDetail === null && <Header />}

        {/* Core View Switchboard Router */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', height: '100%' }}>
          {activeSubView === 'welcome' && <WelcomeView />}
          {activeSubView === 'questionnaire' && <QuestionnaireView />}
          {activeSubView === 'edit_profile' && <EditProfileView />}
          {activeSubView === 'booking_success' && <BookingSuccessView />}
          {activeSubView === 'chat_room' && <ChatView />}

          {activeSubView === 'main' && (
            <>
              {activeTab === 'home' && (
                selectedRoomIdForDetail !== null ? <RoomDetailView /> : <HomeFeedView />
              )}
              {activeTab === 'explore' && <ExploreView />}
              {activeTab === 'matches' && <MatchesView />}
              {activeTab === 'notifications' && <NotificationsView />}
              {activeTab === 'profile' && <ProfileView />}
            </>
          )}
        </div>

        {/* Bottom tabs bar */}
        {showBottomNav && <BottomNav />}

        {/* Toast notifications rendering banner bar */}
        {toast && toast.message && (
          <div 
            style={{
              position: 'absolute',
              top: 48,
              left: 16,
              right: 16,
              backgroundColor: toast.type === 'error' ? '#ef4444' : toast.type === 'success' ? '#22c55e' : '#3b82f6',
              color: 'white',
              padding: '12px 14px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: '600',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              zIndex: 999,
              animation: 'slideUp 0.15s ease forwards'
            }}
            id="global-toast-banner"
          >
            {toast.type === 'success' ? (
              <PartyPopper size={14} style={{ flexShrink: 0 }} />
            ) : (
              <ShieldCheck size={14} style={{ flexShrink: 0 }} />
            )}
            <span>{toast.message}</span>
          </div>
        )}
      </div>
    </div>
  );
}
