import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  ChevronLeft, 
  ChevronRight, 
  Heart, 
  Share2, 
  MapPin, 
  Calendar,
  DollarSign,
  Zap,
  MessageSquare,
  Snowflake,
  Wifi,
  Star,
  ShieldCheck
} from 'lucide-react';
import { RootState } from '../store';
import { toggleFavorite } from '../store/authSlice';
import { 
  setSelectedRoomIdForDetail, 
  setSubView, 
  showToast,
  setActiveTab
} from '../store/uiSlice';
import { mockRooms } from '../data/mockRooms';
import styles from './RoomDetailView.module.scss';
import { setActiveConversation } from '../store/matchSlice';

export default function RoomDetailView() {
  const dispatch = useDispatch();
  const savedRoomIds = useSelector((state: RootState) => state.auth.savedRoomIds);
  const selectedRoomId = useSelector((state: RootState) => state.ui.selectedRoomIdForDetail);

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Retrieve room structure
  const room = mockRooms.find(r => r.id === selectedRoomId) || mockRooms[0];
  const isLiked = savedRoomIds.includes(room.id);

  const nextImage = () => {
    setActiveImageIdx(prev => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setActiveImageIdx(prev => (prev - 1 + room.images.length) % room.images.length);
  };

  const handleHeartToggle = () => {
    dispatch(toggleFavorite(room.id));
    dispatch(showToast({
      message: isLiked ? `Đã gỡ "${room.title}" khỏi danh sách lưu` : `Đã lưu "${room.title}" thành công!`,
      type: 'success'
    }));
  };

  // Simulated link share
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    dispatch(showToast({ message: 'Đã sao chép liên kết chia sẻ căn hộ!', type: 'success' }));
  };

  // Launch live landlord messaging chat page
  const handleChatTrigger = () => {
    dispatch(setActiveConversation(room.id));
    dispatch(setSubView('chat_room'));
  };

  // Submits viewer request
  const handleBookingSubmit = () => {
    dispatch(showToast({ message: 'Đang gửi yêu cầu đặt lịch hẹn...', type: 'info' }));
    
    // Switch to success page after a simulated latency of 800ms
    setTimeout(() => {
      dispatch(setSubView('booking_success'));
    }, 800);
  };

  // Dynamic custom icons for Amenities in RoomDetailView
  const renderAmenityIcon = (name: string) => {
    const s = name.toLowerCase();
    
    if (s.includes('máy lạnh') || s.includes('điều hòa')) {
      return <Snowflake size={18} className={styles.blueIcon} />;
    }
    
    if (s.includes('đậu xe') || s.includes('bãi xe') || s.includes('chỗ để xe')) {
      return (
        <span className={styles.parkingSign}>P</span>
      );
    }
    
    if (s.includes('thú cưng') || s.includes('chó mèo') || s.includes('vật nuôi')) {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={styles.blueIconSvg}>
          <path d="M12 14c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-6-2c0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3-3 1.34-3 3zm12 0c0-1.66-1.34-3-3-3s-3 1.34-3 3 1.34 3 3 3 3-1.34 3-3zM4.5 10c.83 0 1.5-.67 1.5-1.5S5.33 7 4.5 7 3 7.67 3 8.5 3.67 10 4.5 10zm15 0c.83 0 1.5-.67 1.5-1.5S20.33 7 19.5 7s-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm-11-5C9.33 5 10 4.33 10 3.5S9.33 2 8.5 2 7 2.67 7 3.5 7.67 5 8.5 5zm7 0c.83 0 1.5-.67 1.5-1.5S16.33 2 15.5 2s-1.5.67-1.5 1.5.67 1.5 1.5 1.5z"/>
        </svg>
      );
    }
    
    if (s.includes('wifi') || s.includes('internet')) {
      return <Wifi size={18} className={styles.blueIcon} />;
    }
    
    if (s.includes('bếp') || s.includes('nấu ăn') || s.includes('nhà bếp')) {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.blueIconSvg}>
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </svg>
      );
    }
    
    if (s.includes('máy giặt')) {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.blueIconSvg}>
          <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.5 3.5a2 2 0 0 0 2 1.81h14.44a2 2 0 0 0 2-1.81l.5-3.5a2 2 0 0 0-1.38-2.23z" />
          <path d="M6 12v7a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-7" />
        </svg>
      );
    }
    
    return <Wifi size={18} className={styles.blueIcon} />;
  };

  return (
    <div className={styles.detailContainer} id={`property-details-section-${room.id}`}>
      
      {/* Absolute Header matching Mockup */}
      <header className={styles.customHeader}>
        <div className={styles.leftHeader}>
          <button 
            className={styles.backBtn} 
            onClick={() => dispatch(setSelectedRoomIdForDetail(null))} 
            id="btn-back-room-detail"
            title="Quay lại"
          >
            <ChevronLeft size={24} className={styles.backArrow} />
          </button>
          
          <div className={styles.logoBrand}>
            <ShieldCheck size={22} className={styles.brandIcon} />
            <span className={styles.headerLogo}>RoomMatch</span>
          </div>
        </div>

        <div className={styles.headerActions}>
          <button className={styles.iconAction} onClick={handleShare} title="Chia sẻ" id="btn-share-property">
            <Share2 size={21} />
          </button>
          <button className={styles.iconAction} onClick={handleHeartToggle} title="Yêu thích" id="btn-favorite-property">
            <Heart 
              size={21} 
              fill={isLiked ? '#ef4444' : 'none'} 
              stroke={isLiked ? '#ef4444' : 'currentColor'} 
            />
          </button>
        </div>
      </header>

      {/* Main scrollable body viewport wrapper */}
      <div className={styles.scrollableContent}>
        {/* Image carousel */}
        <div className={styles.carouselSection}>
          <img 
            src={room.images[activeImageIdx]} 
            alt={room.title} 
            className={styles.carouselImage} 
          />
          
          {room.images.length > 1 && (
            <>
              <button className={`${styles.navBtn} ${styles.prev}`} onClick={prevImage} id="carousel-btn-prev">
                <ChevronLeft size={20} />
              </button>
              <button className={`${styles.navBtn} ${styles.next}`} onClick={nextImage} id="carousel-btn-next">
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Main information content padding sections */}
        <div className={styles.contentBlock}>
          
          <div className={styles.introHeader}>
            <h2 className={styles.mainTitle}>{room.id === 'room_1' ? 'Chi tiết phòng (VN)' : room.title}</h2>
            <p className={styles.locationText}>
              <MapPin size={15} className={styles.locationIcon} />
              <span>{room.id === 'room_1' ? 'Quận 1, TP. Hồ Chí Minh' : room.address}</span>
            </p>
          </div>

          {/* Highlight rent price */}
          <div className={styles.pricingCard}>
            <span className={styles.price}>
              {room.id === 'room_1' ? '$850/tháng' : `${room.priceFormatted}/tháng`}
            </span>
            <span className={styles.utilityNotice}>Chưa bao gồm điện nước</span>
          </div>

          {/* Room Description */}
          <div className={styles.descriptionSection}>
            <h3 className={styles.sectionTitle}>Mô tả phòng</h3>
            <p className={styles.descParagraph}>
              {room.id === 'room_1' ? (
                <>
                  Tận hưởng không gian sống hiện đại tại trung tâm Quận 1. Căn studio được thiết kế theo phong cách Scandinavian, tối ưu hóa ánh sáng tự nhiên và không gian sống.
                  <br /><br />
                  Nằm trong tòa nhà cao cấp với an ninh 24/7, vị trí thuận tiện để di chuyển đến các khu vực trung tâm, văn phòng và các địa điểm vui chơi giải trí nổi tiếng của thành phố.
                </>
              ) : room.description}
            </p>
          </div>

          {/* Amenities Icons grid */}
          <div className={styles.amenitiesSection}>
            <h3 className={styles.sectionTitle}>Tiện ích</h3>
            <div className={styles.amenitiesGrid}>
              {(room.id === 'room_1' 
                ? ['Máy lạnh', 'Chỗ để xe', 'Cho phép thú cưng', 'Wifi tốc độ cao', 'Bếp riêng', 'Máy giặt']
                : room.amenities.slice(0, 6)
              ).map((am, i) => (
                <div key={i} className={styles.amenityChip}>
                  <div className={styles.iconWrapper}>
                    {renderAmenityIcon(am)}
                  </div>
                  <span className={styles.amenityText}>{am}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Host testimonial review details */}
          {room.reviews.length > 0 && (
            <div className={styles.reviewsSection}>
              <div className={styles.reviewHeadingRow}>
                <h3 className={styles.sectionTitle}>Đánh giá căn hộ</h3>
                <div className={styles.ratingBadge}>
                  <span className={styles.numRating}>{room.rating.toFixed(1)}</span>
                  <Star size={14} className={styles.starIcon} fill="currentColor" />
                </div>
              </div>
              
              <div className={styles.reviewBox}>
                <div className={styles.reviewHeader}>
                  <div className={styles.avatar}>
                    <img src={room.reviews[0].userAvatar} alt={room.reviews[0].userName} />
                  </div>
                  <div className={styles.meta}>
                    <h5 className={styles.reviewerName}>{room.reviews[0].userName}</h5>
                    <p className={styles.reviewerTime}>{room.reviews[0].date}</p>
                  </div>
                </div>
                <p className={styles.reviewContent}>
                  {room.reviews[0].comment}
                </p>
              </div>
            </div>
          )}

          {/* Styled schematic location map */}
          <div className={styles.mapSection}>
            <div className={styles.staticMapBox}>
              <div className={styles.mapVisual}>
                
                {/* Complex decorative schematic elements to make river, park & roads look high fidelity */}
                <svg className={styles.svgMapCanvas} viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* River contour */}
                  <path 
                    className={styles.river} 
                    d="M -10 40 C 20 30, 40 50, 60 70 C 80 90, 100 80, 110 85" 
                  />
                  {/* Park green rect */}
                  <rect className={styles.park} x="10" y="10" width="35" height="18" rx="2" />
                  {/* Roadmap grids */}
                  <line className={styles.road} x1="0" y1="25" x2="100" y2="85" strokeWidth="0.7" />
                  <line className={styles.road} x1="5" y1="52" x2="95" y2="52" strokeWidth="0.7" />
                  <line className={styles.road} x1="55" y1="0" x2="55" y2="100" strokeWidth="0.7" />
                  <path className={styles.majorRoad} d="M 0 85 C 30 70, 70 30, 100 15" strokeWidth="1" />
                </svg>

                {/* Centered target pin matching screen 9 with thick halo */}
                <div className={styles.pulseHalo}>
                  <div className={styles.centerPinHouse}>
                    <svg viewBox="0 0 24 24" fill="currentColor" className={styles.houseIconInside}>
                      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                    </svg>
                  </div>
                </div>

              </div>
              
              <div className={styles.infoBox}>
                <h5 className={styles.mapCardTitle}>Vị trí căn hộ</h5>
                <p className={styles.mapCardAddress}>
                  {room.id === 'room_1' ? 'Phường Bến Nghé, Quận 1' : room.address.split(',').slice(-2).join(',').trim()}
                </p>
                
                <button 
                  className={styles.btnMapRedirect} 
                  onClick={() => {
                    dispatch(showToast({ message: 'Đã định vị thành công! Mở tab bản đồ để xem chi tiết.', type: 'info' }));
                    dispatch(setActiveTab('explore'));
                    dispatch(setSelectedRoomIdForDetail(null));
                  }}
                  id="btn-redirect-map-detail"
                >
                  <span>Xem trên bản đồ</span>
                </button>
              </div>
            </div>
          </div>

          {/* Legal/Rental regulations table */}
          <div className={styles.generalRulesSection}>
            <h3 className={styles.sectionTitle}>Quy định chung</h3>
            <div className={styles.regulationsCard}>
              <div className={styles.regItem}>
                <Calendar size={17} className={styles.regIcon} />
                <span className={styles.regLabel}>Hợp đồng tối thiểu 6 tháng</span>
              </div>
              <div className={styles.regItem}>
                <DollarSign size={17} className={styles.regIcon} />
                <span className={styles.regLabel}>Cọc {room.id === 'room_1' ? '2 tháng' : '1.5 tháng'} tiền phòng</span>
              </div>
              <div className={styles.regItem}>
                <Zap size={17} className={styles.regIcon} />
                <span className={styles.regLabel}>Điện: {room.id === 'room_1' ? '4,000 VND/kWh' : '3,800 VND/kWh'}</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Sticky footer CTAs */}
      <footer className={styles.stickyCtaFooter}>
        <button 
          className={styles.btnUtilTrigger} 
          onClick={handleChatTrigger}
          title="Nhắn tin trò chuyện"
          id="btn-trigger-active-chat"
        >
          <MessageSquare size={22} />
        </button>
        <button 
          className={styles.btnCtaSubmit} 
          onClick={handleBookingSubmit}
          id="btn-submit-booking-request"
        >
          <span>Gửi yêu cầu xem phòng</span>
        </button>
      </footer>

    </div>
  );
}
