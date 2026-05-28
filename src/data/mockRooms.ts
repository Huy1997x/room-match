import { Room } from '../types';

export const mockRooms: Room[] = [
  {
    id: 'room_1',
    title: 'Căn hộ Studio Hiện đại Quận 1',
    price: 8500000,
    priceFormatted: '8.500.000đ',
    area: 35,
    address: 'Đường Nguyễn Huệ, Phường Bến Nghé, Quận 1',
    district: 'Quận 1',
    distanceToCenter: 0.2,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Máy lạnh', 'Chỗ để xe', 'Cho phép thú cưng', 'Wifi tốc độ cao', 'Bếp riêng', 'Máy giặt', 'Ban công'],
    realityScore: 95,
    isVerified: true,
    isReady: true,
    description: 'Căn studio được thiết kế theo phong cách Scandinavian tối giản, tối ưu hóa ánh sáng tự nhiên và không gian sống. Nằm trong tòa nhà cao cấp với an ninh 24/7, vị trí thuận tiện để di chuyển đến các khu vực trung tâm, văn phòng và các địa điểm vui chơi giải trí nổi tiếng của thành phố.',
    landlord: {
      name: 'Minh Trần',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      description: 'Chủ nhà thân thiện, phản hồi nhanh chóng và luôn hỗ trợ người thuê hết mình.',
      rating: 4.9,
      responseTime: 'Trong vòng 1 giờ'
    },
    details: {
      contractMin: 'Tối thiểu 6 tháng',
      deposit: 'Cọc 2 tháng tiền phòng',
      electricity: '4,000 VND/kWh',
      water: '100,000 VND/người',
      wifi: 'Miễn phí'
    },
    rating: 4.9,
    reviews: [
      {
        id: 'rev_1',
        userName: 'Elena Rodriguez',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
        rating: 4.9,
        date: '6 tháng trước',
        comment: 'Phòng rất mới và sạch sẽ. Ánh sáng tự nhiên rất tốt, đúng như trong ảnh. Tòa nhà yên tĩnh và an ninh.'
      }
    ],
    coordinates: { x: 35, y: 45 }
  },
  {
    id: 'room_2',
    title: 'Luxury Room Bình Thạnh',
    price: 6200000,
    priceFormatted: '6.200.000đ',
    area: 28,
    address: 'Đường Nguyễn Hữu Cảnh, Phường 22, Bình Thạnh',
    district: 'Bình Thạnh',
    distanceToCenter: 2.5,
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Máy lạnh', 'Chỗ để xe', 'Wifi tốc độ cao', 'Máy giặt', 'Giờ giấc tự do'],
    realityScore: 91,
    isVerified: true,
    isReady: true,
    description: 'Phòng deluxe rộng rãi, đầy đủ nội thất sang trọng, ấm cúng. Nằm gần sông nên không khí rất mát mẻ và trong lành. Cách Landmark 81 chỉ 5 phút đi bộ.',
    landlord: {
      name: 'Nguyễn Hương',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
      description: 'Quản lý căn hộ cho thuê chuyên nghiệp tại khu vực Bình Thạnh.',
      rating: 4.7,
      responseTime: 'Trong vòng 30 phút'
    },
    details: {
      contractMin: 'Tối thiểu 6 tháng',
      deposit: 'Cọc 1.5 tháng tiền phòng',
      electricity: '3,800 VND/kWh',
      water: '150,000 VND/người'
    },
    rating: 4.7,
    reviews: [
      {
        id: 'rev_2',
        userName: 'Văn Lâm',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
        rating: 4.8,
        date: '3 tháng trước',
        comment: 'Phòng đẹp, vị trí tiện lợi. Chị chủ nhà hỗ trợ cực kỳ nhiệt tình khi mình gặp vấn đề với bóng đèn.'
      }
    ],
    coordinates: { x: 55, y: 35 }
  },
  {
    id: 'room_3',
    title: 'Scenic Valley Q.7 Luxury Apartment',
    price: 12000000,
    priceFormatted: '12.000.000đ',
    area: 45,
    address: 'Khu đô thị Phú Mỹ Hưng, Tân Phú, Quận 7',
    district: 'Quận 7',
    distanceToCenter: 6.0,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Máy lạnh', 'Chỗ để xe', 'Cho phép thú cưng', 'Wifi tốc độ cao', 'Bếp riêng', 'Nhà vệ sinh riêng', 'Ban công'],
    realityScore: 98,
    isVerified: true,
    isReady: true,
    description: 'Căn hộ view trực diện hồ bơi và công viên Scenic Valley. Thích hợp cho người nước ngoài, chuyên gia hoặc cặp đôi muốn tận hưởng môi trường sống văn minh, an toàn bậc nhất Tp.HCM.',
    landlord: {
      name: 'Robert Tan',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      description: 'Chuyên viên quản lý bất động sản cao cấp.',
      rating: 5.0,
      responseTime: 'Trong vòng 15 phút'
    },
    details: {
      contractMin: 'Tối thiểu 1 năm',
      deposit: 'Cọc 2 tháng tiền phòng',
      electricity: 'Theo giá nhà nước',
      water: '200,000 VND/người',
      wifi: 'Mạng riêng cáp quang'
    },
    rating: 5.0,
    reviews: [
      {
        id: 'rev_3',
        userName: 'Kim Myung-woo',
        userAvatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80',
        rating: 5.0,
        date: '1 tháng trước',
        comment: 'Clean environment and professional landlord. Excellent security. Recommend!'
      }
    ],
    coordinates: { x: 45, y: 75 }
  },
  {
    id: 'room_4',
    title: 'Căn hộ Studio cao cấp - Quận 1',
    price: 7500000,
    priceFormatted: '7.500.000 VNĐ',
    area: 30,
    address: 'Đầu hẻm Đa Kao, Phường Đa Kao, Quận 1',
    district: 'Quận 1',
    distanceToCenter: 1.1,
    images: [
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Máy lạnh', 'Chỗ để xe', 'Wifi tốc độ cao', 'Bếp riêng', 'Máy giặt', 'Giờ giấc tự do'],
    realityScore: 88,
    isVerified: true,
    isReady: true,
    description: 'Vị trí đắc địa tại khu Đa Kao sầm uất. Đầy đủ tiện nghi cao cấp, chỉ xách vali vào là ở. Thích hợp bạn trẻ năng động cần sự tiện ích và trung tâm.',
    landlord: {
      name: 'Nguyễn Văn A',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80',
      description: 'Chủ nhà vui vẻ, yêu thích chạy bộ và thích chia sẻ kinh nghiệm cuộc sống thành thị.',
      rating: 4.6,
      responseTime: 'Trong ngày'
    },
    details: {
      contractMin: 'Tối thiểu 6 tháng',
      deposit: 'Cọc 1 tháng tiền phòng',
      electricity: '4,000 VND/kWh',
      water: '100,000 VND/người'
    },
    rating: 4.6,
    reviews: [
      {
        id: 'rev_4',
        userName: 'Hoàng Anh',
        userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80',
        rating: 4.6,
        date: '2 tháng trước',
        comment: 'Chỗ ở thuận tiện đi lại, xung quanh có cực kì nhiều quán ăn ngon. Anh chủ nhà thân thiện.'
      }
    ],
    coordinates: { x: 30, y: 35 }
  },
  {
    id: 'room_5',
    title: 'Phòng lầu đúc ban công Phú Nhuận',
    price: 4800000,
    priceFormatted: '4.800.000đ',
    area: 25,
    address: 'Đường Phan Xích Long, Phường 2, Phú Nhuận',
    district: 'Phú Nhuận',
    distanceToCenter: 3.0,
    images: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Máy lạnh', 'Nhà vệ sinh riêng', 'Bếp riêng', 'Ban công', 'Giờ giấc tự do'],
    realityScore: 92,
    isVerified: false,
    isReady: true,
    description: 'Phòng trọ dịch vụ cao cấp trong hẻm xe hơi yên tĩnh Phan Xích Long. Gần khu trung tâm ẩm thực tấp nập, thích hợp các bạn trẻ văn phòng.',
    landlord: {
      name: 'Lê Kiệt',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80',
      description: 'Chủ sở hữu chuỗi phòng trọ cho thuê uy tín tại Phú Nhuận.',
      rating: 4.5,
      responseTime: 'Trong vòng 2 giờ'
    },
    details: {
      contractMin: 'Tối thiểu 3 tháng',
      deposit: 'Cọc 1 tháng tiền phòng',
      electricity: '3,800 VND/kWh',
      water: '100,000 VND/người'
    },
    rating: 4.4,
    reviews: [],
    coordinates: { x: 20, y: 25 }
  }
];
