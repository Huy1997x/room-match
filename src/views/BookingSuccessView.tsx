import { useDispatch, useSelector } from 'react-redux';
import { Check, MessageSquare, ShieldCheck, Clock } from 'lucide-react';
import { RootState } from '../store';
import { mockRooms } from '../data/mockRooms';
import { 
  setSubView, 
  setSelectedRoomIdForDetail, 
  setActiveTab,
  showToast 
} from '../store/uiSlice';
import { setActiveConversation } from '../store/matchSlice';
import styles from './BookingSuccessView.module.scss';

export default function BookingSuccessView() {
  const dispatch = useDispatch();
  const selectedRoomId = useSelector((state: RootState) => state.ui.selectedRoomIdForDetail);

  const room = mockRooms.find(r => r.id === selectedRoomId) || mockRooms[0];

  const handleBackToSearch = () => {
    dispatch(setSelectedRoomIdForDetail(null));
    dispatch(setSubView('main'));
    dispatch(setActiveTab('home'));
  };

  const handleMessageHost = () => {
    // Save active chat target
    dispatch(setActiveConversation(room.id));
    dispatch(setSubView('chat_room'));
    dispatch(showToast({ message: `Đang kết nối với chủ nhà ${room.landlord.name}`, type: 'success' }));
  };

  return (
    <div className={styles.container} id="booking-success-view">
      
      <div className={styles.successSection}>
        <div className={styles.checkCircle}>
          <Check size={36} strokeWidth={3} />
        </div>
        <div className={styles.texts}>
          <h3>Gửi yêu cầu xem phòng thành công!</h3>
          <p>Chủ nhà sẽ sớm liên hệ trực tiếp với bạn để xác nhận lịch hẹn xem phòng.</p>
        </div>
      </div>

      {/* Styled Landlord Card Snippet */}
      <div className={styles.hostCard}>
        <div className={styles.avatar}>
          <img src={room.landlord.avatar} alt={room.landlord.name} />
        </div>
        <div className={styles.meta}>
          <h5>Chủ nhà: {room.landlord.name}</h5>
          <p>Thời gian phản hồi: {room.landlord.responseTime}</p>
        </div>
        <span className={styles.badge}>Chủ nhà tin cậy</span>
      </div>

      {/* Booking Room info snippet card */}
      <div className={styles.roomSnippet}>
        <div className={styles.thumb}>
          <img src={room.images[0]} alt={room.title} />
        </div>
        <div className={styles.info}>
          <h4>{room.title}</h4>
          <p>{room.address}</p>
          <span className={styles.pricing}>{room.priceFormatted}đ/tháng</span>
        </div>
      </div>

      {/* Navigation action controls */}
      <div className={styles.actions}>
        <button className={styles.btnMessageHost} onClick={handleMessageHost} id="success-goto-chat">
          <MessageSquare size={16} />
          <span>Nhắn tin cho chủ nhà</span>
        </button>
        <button className={styles.btnBackToSearch} onClick={handleBackToSearch} id="success-back-to-home">
          Quay lại trang tìm kiếm
        </button>
      </div>

      {/* Reassurance assurances */}
      <div className={styles.trustSeals}>
        <span className={styles.sealBadge}>
          <ShieldCheck size={13} style={{ color: '#22c55e' }} />
          <span>Giao dịch an toàn</span>
        </span>
        <span className={styles.sealBadge}>
          <Clock size={13} style={{ color: '#3b82f6' }} />
          <span>Phản hồi trong 24h</span>
        </span>
      </div>

      {/* Floating alert toast notification badge */}
      <div className={styles.bottomNotificationToast}>
        <span className={styles.greenDot} />
        <span>Yêu cầu của bạn đã được ưu tiên xử lý!</span>
      </div>

    </div>
  );
}
