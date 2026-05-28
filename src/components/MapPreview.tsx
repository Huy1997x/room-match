import { useState } from 'react';
import { Room } from '../types';
import { MapPin, Star } from 'lucide-react';
import styles from './MapPreview.module.scss';

interface MapPreviewProps {
  rooms: Room[];
  onSelectRoom: (roomId: string) => void;
}

export default function MapPreview({ rooms, onSelectRoom }: MapPreviewProps) {
  const [activeRoomId, setActiveRoomId] = useState<string | null>(rooms[0]?.id || null);

  const activeRoom = rooms.find(r => r.id === activeRoomId);

  // Helper to format short prices on indicators (e.g. 8.5M or 6.2M)
  const formatShortPrice = (price: number) => {
    return `${(price / 1000000).toFixed(1)}Tr`; // 8.5Tr in Vietnamese slang
  };

  return (
    <div className={styles.mapContainer} id="map-preview-canvas">
      
      {/* Decorative SVG Map Graphics mimicking District 1, Saigon layout */}
      <svg className={styles.svgMapCanvas} viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Saigon River blue contour */}
        <path 
          className={styles.river} 
          d="M -10 30 C 20 25, 40 45, 60 70 C 80 90, 100 85, 110 90" 
        />
        
        {/* Botanic Park green block */}
        <rect className={styles.park} x="15" y="10" width="30" height="20" rx="3" />
        
        {/* Basic Streets grids */}
        <line className={styles.road} x1="10" y1="5" x2="90" y2="85" />
        <line className={styles.road} x1="5" y1="50" x2="95" y2="50" />
        <line className={styles.road} x1="50" y1="5" x2="50" y2="95" />
        
        {/* Major Boulevard Boulevard */}
        <path className={styles.majorRoad} d="M 10 90 L 90 10" />
      </svg>

      {/* Helper metadata tag */}
      <span className={styles.mapMetaLabel}>
        TP. Hồ Chí Minh — Quận 1 & Lân cận
      </span>

      {/* Absolute price markers */}
      {rooms.map(room => {
        const isActive = activeRoomId === room.id;
        
        return (
          <div
            key={room.id}
            className={`${styles.pricePin} ${isActive ? styles.active : ''}`}
            style={{ 
              left: `${room.coordinates.x}%`, 
              top: `${room.coordinates.y}%` 
            }}
            onClick={() => setActiveRoomId(room.id)}
            id={`map-pin-${room.id}`}
          >
            {room.isVerified && <span className={styles.starBadge}>⭐</span>}
            <span>{formatShortPrice(room.price)}</span>
          </div>
        );
      })}

      {/* Floating Bottom Card Preview */}
      {activeRoom && (
        <div className={styles.previewDrawer} id={`map-preview-drawer-${activeRoom.id}`}>
          <div className={styles.thumbnail}>
            <img src={activeRoom.images[0]} alt={activeRoom.title} />
          </div>
          <div className={styles.details}>
            <div className={styles.topLine}>
              <h4>{activeRoom.title}</h4>
              <span className={styles.priceLabel}>{activeRoom.priceFormatted}</span>
            </div>
            <p className={styles.address}>
              <MapPin size={11} />
              <span>{activeRoom.address}</span>
            </p>
            <div className={styles.actions}>
              <button 
                className={`${styles.btnAction} ${styles.btnDismiss}`}
                onClick={() => setActiveRoomId(null)}
                id="btn-dismiss-map-preview"
              >
                Đóng
              </button>
              <button 
                className={`${styles.btnAction} ${styles.btnDetail}`}
                onClick={() => onSelectRoom(activeRoom.id)}
                id={`btn-view-map-detail-${activeRoom.id}`}
              >
                Xem chi tiết
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
