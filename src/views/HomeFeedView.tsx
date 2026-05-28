import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, Sliders, X, Heart, MapPin, RefreshCw, Smile, Map } from 'lucide-react';
import { RootState } from '../store';
import { toggleFavorite } from '../store/authSlice';
import { addMatch } from '../store/matchSlice';
import { 
  setSelectedRoomIdForDetail, 
  setShowFilters, 
  toggleMapView, 
  showToast,
  setActiveTab
} from '../store/uiSlice';
import { mockRooms } from '../data/mockRooms';
import styles from './HomeFeedView.module.scss';
import MapPreview from '../components/MapPreview';

export default function HomeFeedView() {
  const dispatch = useDispatch();
  const savedRoomIds = useSelector((state: RootState) => state.auth.savedRoomIds);
  const { mapViewActive, activeSubView } = useSelector((state: RootState) => state.ui);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchWord, setSearchWord] = useState('');

  // 1. Filter overall lists by search keyword matching room districts or titles
  const filteredRooms = mockRooms.filter(room => {
    const matchQuery = searchWord.toLowerCase().trim();
    if (!matchQuery) return true;
    return (
      room.title.toLowerCase().includes(matchQuery) ||
      room.district.toLowerCase().includes(matchQuery) ||
      room.address.toLowerCase().includes(matchQuery)
    );
  });

  // Active room loaded in deck swiper
  const activeRoom = filteredRooms[currentIndex];
  const isLast = currentIndex >= filteredRooms.length;

  // Handles skipping / dislikes
  const handleDislike = () => {
    if (isLast) return;
    dispatch(showToast({ message: 'Bỏ qua phòng này', type: 'info' }));
    setCurrentIndex(prev => prev + 1);
  };

  // Handles liking and matched validation
  const handleLike = () => {
    if (isLast) return;
    const room = activeRoom;
    const alreadySaved = savedRoomIds.includes(room.id);
    
    // Toggle Redux Favorite
    if (!alreadySaved) {
      dispatch(toggleFavorite(room.id));
    }

    // Showcase Match notification automatically for our Vietnamese users!
    // Room 1 (Studio Quận 1) or Room 3 gets matching automatic feedback to match the Screenshots!
    const isMatched = room.id === 'room_1' || room.id === 'room_3' || room.id === 'room_4';
    if (isMatched) {
      // Create new match in historical logs
      dispatch(addMatch({
        id: `m_rec_${room.id}`,
        room: room,
        matchedAt: 'Hôm nay',
        status: 'connected',
        lastMessage: 'Chào bạn! Mình có thể giúp gì được cho bạn?'
      }));

      dispatch(showToast({
        message: `Match thành công! Bạn đã kết nối với ${room.landlord.name}.`,
        type: 'success'
      }));
    } else {
      dispatch(showToast({
        message: `Đã lưu "${room.title}" vào mục yêu thích.`,
        type: 'success'
      }));
    }

    // Go to next card
    setCurrentIndex(prev => prev + 1);
  };

  const handleResetDeck = () => {
    setCurrentIndex(0);
  };

  const handleRoomClick = (roomId: string) => {
    dispatch(setSelectedRoomIdForDetail(roomId));
  };

  return (
    <div className={styles.homeContainer} id="home-feed-dashboard">
      
      {/* Dynamic Search top container */}
      <div className={styles.searchBar}>
        <div className={styles.searchBox}>
          <Search size={18} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Tìm kiếm theo khu vực..." 
            value={searchWord}
            onChange={(e) => {
              setSearchWord(e.target.value);
              setCurrentIndex(0); // Reset swipe context on filter input
            }}
            id="home-search-input"
          />
        </div>
        <button 
          className={styles.btnFilterToggle} 
          onClick={() => dispatch(setActiveTab('explore'))}
          title="Bộ lọc nâng cao"
          id="btn-filter-drawer-header"
        >
          <Sliders size={18} />
        </button>
      </div>

      {/* Map display override or listing feed panels */}
      {mapViewActive ? (
        <MapPreview rooms={filteredRooms} onSelectRoom={handleRoomClick} />
      ) : isLast ? (
        /* Card Deck is exhausted, display beautiful reset panel */
        <div className={styles.emptyExploreContainer} id="deck-empty-placeholder">
          <div className={styles.recycleIcon}>
            <Smile size={60} />
          </div>
          <h4>Hết phòng để lướt rồi!</h4>
          <p>Bạn có muốn đặt lại danh sách phòng để tìm thêm đề xuất?</p>
          <button className={styles.btnRefresh} onClick={handleResetDeck} id="btn-reset-deck">
            Xem lại từ đầu
          </button>
        </div>
      ) : (
        /* Actual interactive card deck mimicking Screen 4 */
        <div className={styles.deckContainer}>
          <div className={styles.swipeCardWrapper}>
            <div className={styles.swipeCard} id={`swipe-card-${activeRoom.id}`}>
              
              {/* Cover Image Slider and status badges */}
              <div 
                className={styles.imageSection} 
                onClick={() => handleRoomClick(activeRoom.id)}
                title="Nhấn để xem chi tiết"
              >
                <img src={activeRoom.images[0]} alt={activeRoom.title} />
                
                {activeRoom.isVerified && (
                  <span className={styles.verifiedBadge}>
                    ĐÃ XÁC MINH
                  </span>
                )}
                {activeRoom.isReady && (
                  <span className={styles.readyBadge}>
                    Sẵn sàng dọn vào
                  </span>
                )}
              </div>

              {/* Floating heart/cancel actions on image border junction */}
              <div className={styles.actionBubbles} onClick={(e) => e.stopPropagation()}>
                <button 
                  className={`${styles.btnAction} ${styles.dislike}`} 
                  onClick={(e) => { e.stopPropagation(); handleDislike(); }}
                  title="Bỏ qua"
                  id="btn-action-dislike"
                >
                  <X size={24} />
                </button>
                <button 
                  className={`${styles.btnAction} ${styles.like} ${savedRoomIds.includes(activeRoom.id) ? styles.liked : ''}`} 
                  onClick={(e) => { e.stopPropagation(); handleLike(); }}
                  title="Match & Lưu"
                  id="btn-action-like"
                >
                  <Heart size={24} fill={savedRoomIds.includes(activeRoom.id) ? '#0257cd' : 'none'} />
                </button>
              </div>

              {/* Information panels */}
              <div className={styles.infoSection}>
                <div className={styles.topLine}>
                  <div className={styles.titleArea} onClick={() => handleRoomClick(activeRoom.id)}>
                    <h3>{activeRoom.id === 'room_1' ? 'Căn hộ Studio Hiện đại' : activeRoom.title}</h3>
                    <p className={styles.locationText}>
                      <MapPin size={14} className={styles.pinIcon} />
                      <span>{activeRoom.id === 'room_1' ? 'Quận 1, TP.HCM' : `${activeRoom.district}, TP.HCM`}</span>
                    </p>
                  </div>
                  <div className={styles.priceContainer}>
                    <span className={styles.priceValue}>
                      {activeRoom.id === 'room_1' ? '$850' : activeRoom.id === 'room_2' ? '$620' : activeRoom.id === 'room_3' ? '$1,200' : activeRoom.id === 'room_4' ? '$750' : '$480'}
                    </span>
                    <span className={styles.priceUnit}>/tháng</span>
                  </div>
                </div>

                <div className={styles.tagsContainer}>
                  <span className={styles.tag}>Full nội thất</span>
                  <span className={styles.tag}>Cửa sổ lớn</span>
                  <span className={styles.tag}>Ban công</span>
                </div>

                <p className={styles.descriptionQuote}>
                  {activeRoom.description}
                </p>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
