import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Calendar, Compass, MessageSquare, Clock, ShieldCheck, Check, History, ArrowLeft } from 'lucide-react';
import { RootState } from '../store';
import { setSubView, setActiveTab, showToast } from '../store/uiSlice';
import { setActiveConversation } from '../store/matchSlice';
import { MatchRecord } from '../types';
import styles from '../styles/MatchesView.module.scss';

export default function MatchesView() {
  const dispatch = useDispatch();
  const matches = useSelector((state: RootState) => state.matches.matches);
  const [activeSegment, setActiveSegment] = useState<'all' | 'connected' | 'pending'>('all');

  const filteredMatches = matches.filter(rec => {
    if (activeSegment === 'all') return true;
    return rec.status === activeSegment;
  });

  const handleMatchClick = (rec: MatchRecord) => {
    if (rec.status === 'connected') {
      dispatch(setActiveConversation(rec.room.id));
      dispatch(setSubView('chat_room'));
    } else {
      dispatch(showToast({
        message: `Yêu cầu đang chờ duyệt. Chủ nhà ${rec.room.landlord.name} sẽ xác thực sớm!`,
        type: 'info'
      }));
    }
  };

  const handleKhampHaNgay = () => {
    dispatch(setActiveTab('home'));
  };

  return (
    <div className={styles.container} id="matches-history-dashboard">
      
      {/* Fixed Navigation Header similar to NotificationsView */}
      <header className={styles.navigationHeader} id="matches-top-header">
        <button 
          className={styles.backBtn} 
          onClick={() => dispatch(setActiveTab('home'))}
          title="Quay lại trang chủ"
          id="btn-matches-back"
          type="button"
        >
          <ArrowLeft size={20} />
        </button>
        
        <span className={styles.navTitle}>Lịch sử Match</span>
        
        <div className={styles.rightPlaceholder} />
      </header>

      {/* Scrollable content body */}
      <div className={styles.scrollContent}>

        {/* 2. Segmented tab row design mirroring mockup */}
      <div className={styles.segmentRow}>
        <button 
          className={`${styles.chip} ${activeSegment === 'all' ? styles.active : ''}`}
          onClick={() => setActiveSegment('all')}
          id="segment-all"
          type="button"
        >
          Tất cả
        </button>
        <button 
          className={`${styles.chip} ${activeSegment === 'connected' ? styles.active : ''}`}
          onClick={() => setActiveSegment('connected')}
          id="segment-connected"
          type="button"
        >
          Đã kết nối
        </button>
        <button 
          className={`${styles.chip} ${activeSegment === 'pending' ? styles.active : ''}`}
          onClick={() => setActiveSegment('pending')}
          id="segment-pending"
          type="button"
        >
          Đang chờ
        </button>
      </div>

      {/* 3. Match Records list vertical deck */}
      {filteredMatches.length === 0 ? (
        <div style={{ padding: '38px 16px', textAlign: 'center', color: '#64748b', fontSize: '13.5px' }}>
          Không tìm thấy lịch sử kết nối nào ở mục này.
        </div>
      ) : (
        <div className={styles.listColumn}>
          {filteredMatches.map(record => {
            const isConnected = record.status === 'connected';
            const room = record.room;
            return (
              <div 
                key={record.id} 
                className={styles.matchCard}
                onClick={() => handleMatchClick(record)}
                id={`match-record-card-${room.id}`}
              >
                
                {/* Image thumb area with green reality overlap check bubble */}
                <div className={styles.thumbArea}>
                  <img src={room.images[0]} alt={room.title} className={styles.roomThumb} />
                  {/* Mockup '✓ 95%' Similarity badge overlayed on first item */}
                  {room.id === 'room_1' && (
                    <span className={styles.similarityScore}>
                      ✓ 95%
                    </span>
                  )}
                </div>

                {/* Info summary */}
                <div className={styles.detailArea}>
                  <h4 className={styles.cardTitle}>{room.id === 'room_3' ? 'Scenic Valley Q.7' : room.id === 'room_1' ? 'Căn hộ Studio Quận 1' : room.title}</h4>
                  <span className={styles.price}>{room.priceFormatted}/tháng</span>
                  <div className={styles.dateRow}>
                    <Calendar size={13} className={styles.calendarIcon} />
                    <span>{record.matchedAt}</span>
                  </div>
                </div>

                {/* Right Status Badge and Action link areas */}
                <div className={styles.statusBadgeArea}>
                  <span className={`${styles.statusTag} ${isConnected ? styles.connected : styles.pending}`}>
                    {isConnected ? 'ĐÃ KẾT NỐI' : 'ĐANG CHỜ'}
                  </span>

                  <div className={styles.bottomRightInfo}>
                    {record.id === 'match_1' && (
                      <div className={styles.avatarsGroup}>
                        <div className={styles.miniavatar}>
                          <img src={room.landlord.avatar} alt="Host Avatar" />
                        </div>
                        <div className={styles.miniavatarMore}>+1</div>
                      </div>
                    )}

                    {record.id === 'match_2' && (
                      <span className={styles.verifiedText}>
                        Đã xác thực
                      </span>
                    )}

                    {record.id === 'match_3' && (
                      <button 
                        className={styles.bottomLinkBtn} 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMatchClick(record);
                        }}
                        id={`chat-action-link-${room.id}`}
                        type="button"
                      >
                        Nhắn tin
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* 4. Secondary Blue Dashed Suggestion Banner box matching mockup */}
      <div className={styles.suggestionBlock}>
        <div className={styles.historyIconCircle}>
          <History size={24} className={styles.clockIcon} />
        </div>
        <h5 className={styles.suggestionHeading}>Cần thêm lựa chọn?</h5>
        <p className={styles.suggestionParagraph}>
          Tiếp tục khám phá các phòng phù hợp với phong cách sống của bạn.
        </p>
        <button 
          className={styles.btnActionBlock} 
          onClick={handleKhampHaNgay} 
          id="matches-help-browse"
          type="button"
        >
          Khám phá ngay
        </button>
      </div>

    </div>
  </div>
  );
}
