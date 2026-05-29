import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from './store';
import { hideToast, TabType, setSubView, setActiveTab, handleDialogContent } from './store/uiSlice';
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
    toast,
    dialog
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

        {/* Modal Dialog for alerts/notices */}
        {dialog && (
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '24px',
              animation: 'fadeIn 0.2s ease forwards'
            }}
            onClick={() => dispatch(handleDialogContent(null))}
            id="global-dialog-overlay"
          >
            <div 
              style={{
                backgroundColor: 'white',
                borderRadius: '24px',
                padding: '28px 24px 24px',
                width: '100%',
                maxWidth: '310px',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                textAlign: 'center',
                animation: 'scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
              onClick={(e) => e.stopPropagation()}
              id="global-dialog-container"
            >
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '12px', marginTop: 0, fontFamily: 'system-ui, sans-serif' }}>
                {dialog.title}
              </h3>
              <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.5', marginBottom: '24px', marginTop: 0, fontFamily: 'system-ui, sans-serif' }}>
                {dialog.contentPopup}
              </p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                {dialog.buttonRight ? (
                  <>
                    <button 
                      style={{
                        padding: '12px 20px',
                        borderRadius: '100px',
                        border: '1px solid #cbd5e1',
                        backgroundColor: 'white',
                        color: '#475569',
                        fontSize: '13.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        flex: 1,
                        transition: 'all 0.2s'
                      }}
                      onClick={() => dispatch(handleDialogContent(null))}
                    >
                      {dialog.buttonLeft}
                    </button>
                    <button 
                      style={{
                        padding: '12px 20px',
                        borderRadius: '100px',
                        border: 'none',
                        backgroundColor: '#0257cd',
                        color: 'white',
                        fontSize: '13.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        flex: 1,
                        transition: 'all 0.2s'
                      }}
                      onClick={() => dispatch(handleDialogContent(null))}
                    >
                      {dialog.buttonRight}
                    </button>
                  </>
                ) : (
                  <button 
                    style={{
                      padding: '12px 24px',
                      borderRadius: '100px',
                      border: 'none',
                      backgroundColor: '#0257cd',
                      color: 'white',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      width: '100%',
                      boxShadow: '0 4px 12px rgba(2, 87, 205, 0.25)',
                      transition: 'all 0.2s'
                    }}
                    onClick={() => dispatch(handleDialogContent(null))}
                    id="btn-dialog-close"
                  >
                    {dialog.buttonLeft}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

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

