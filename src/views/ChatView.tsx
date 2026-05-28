import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronLeft, Send, ShieldCheck, PlusCircle } from 'lucide-react';
import { RootState } from '../store';
import { setSubView, showToast, setActiveTab } from '../store/uiSlice';
import { mockRooms } from '../data/mockRooms';
import styles from './ChatView.module.scss';

interface ChatBubble {
  id: string;
  sender: 'user' | 'landlord';
  text: string;
  timestamp?: string; // Optional so we can precisely place timestamps under specific groups of messages as in mockup
  statusText?: string; // e.g. "Đã xem"
}

export default function ChatView() {
  const dispatch = useDispatch();
  const activeRoomId = useSelector((state: RootState) => state.matches.activeConversationId);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Retrieve room details for matching landlord
  const room = mockRooms.find(r => r.id === activeRoomId) || mockRooms[0];
  const landlord = {
    ...room.landlord,
    name: 'Minh Trần', // Enforce "Minh Trần" for strict fidelity to user's requested layout screenshot
  };

  // Initialize interactive messages matching screenshot EXACTLY
  const [messages, setMessages] = useState<ChatBubble[]>([
    {
      id: 'mock_1',
      sender: 'landlord',
      text: 'Chào bạn! Mình thấy bạn đang quan tâm đến phòng ngủ chính tại Chelsea.',
    },
    {
      id: 'mock_2',
      sender: 'landlord',
      text: 'Mình đang tìm một người ở cùng yên tĩnh và tôn trọng không gian chung. Bạn thấy mình có phù hợp không?',
      timestamp: '10:46 SA',
    },
    {
      id: 'mock_3',
      sender: 'user',
      text: 'Chắc chắn rồi! Mình làm việc tại nhà hầu hết các ngày nhưng rất gọn gàng và thích không gian yên bình.',
      timestamp: '10:48 SA',
      statusText: 'Đã xem',
    },
    {
      id: 'mock_info_shield_card',
      sender: 'landlord', // Handle specially in HTML render
      text: 'SECURITY_BANNER_ROOMMATCH', 
    },
    {
      id: 'mock_4',
      sender: 'landlord',
      text: 'Thật tuyệt khi nghe vậy. Mình từng gặp vấn đề với bạn ở cùng ồn ào trước đây, nên sự yên tĩnh là ưu tiên hàng đầu của mình.',
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Auto scroll down to bottom on messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsgId = `user_${Date.now()}`;
    const userTimestamp = new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).replace('PM', 'CH').replace('AM', 'SA');

    const newMsg: ChatBubble = {
      id: userMsgId,
      sender: 'user',
      text: textToSend,
      timestamp: userTimestamp,
      statusText: 'Đã gửi'
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');

    // Trigger host answering simulation after 1000ms delay
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      
      const hostMsgId = `host_${Date.now()}`;
      let hostText = `Dạ, mình ghi nhận thông tin ạ! Mình sẽ phản hồi lại bạn sớm nhé.`;

      // Custom contextual responses for icebreakers
      const cleanLower = textToSend.toLowerCase();
      if (cleanLower.includes('yên tĩnh')) {
        hostText = `Căn phòng này cực kỳ yên tĩnh nhé bạn, thích hợp cho ai cần không gian yên bình tĩnh lặng làm việc học tập ạ.`;
      } else if (cleanLower.includes('thú cưng') || cleanLower.includes('chó') || cleanLower.includes('mèo')) {
        hostText = `Dạ bên mình hỗ trợ cho phép nuôi thú cưng nhỏ gọn gàng sạch sẽ nha bạn!`;
      }

      const hostReply: ChatBubble = {
        id: hostMsgId,
        sender: 'landlord',
        text: hostText,
        timestamp: new Date().toLocaleTimeString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).replace('PM', 'CH').replace('AM', 'SA')
      };

      setMessages(prev => [...prev, hostReply]);
    }, 1200);
  };

  const handleIcebreakerClick = (phrase: string) => {
    handleSendMessage(phrase);
  };

  const handleBack = () => {
    dispatch(setSubView('main'));
    dispatch(setActiveTab('matches'));
  };

  return (
    <div className={styles.chatContainer} id="roommatch-active-chat-panel">
      
      {/* Top Custom Header exactly matching mockup */}
      <div className={styles.chatHeader}>
        <button className={styles.btnBack} onClick={handleBack} id="btn-chat-back">
          <ChevronLeft size={24} className={styles.backChevronIcon} />
        </button>
        
        <div className={styles.hostIdentity}>
          <div className={styles.avatarWrapper}>
            <img src={landlord.avatar} alt={landlord.name} className={styles.avatarImg} />
            <span className={styles.statusActiveDot} />
          </div>
          <div className={styles.meta}>
            <h4 className={styles.hostName}>{landlord.name}</h4>
            <span className={styles.verifiedSubtext}>Đã xác minh</span>
          </div>
        </div>
      </div>

      {/* Message box scroll lists */}
      <div className={styles.messagesWindow} ref={scrollRef}>
        {messages.map((msg) => {
          if (msg.text === 'SECURITY_BANNER_ROOMMATCH') {
            return (
              <div className={styles.privacyBoxNotice} key={msg.id} id="chat-security-disclaimer">
                <div className={styles.shieldIconContainer}>
                  <ShieldCheck size={20} className={styles.shieldCheckIcon} />
                </div>
                <p className={styles.privacyText}>
                  Bạn đang trò chuyện với tài khoản <strong>Đã xác minh</strong>. RoomMatch bảo vệ quyền riêng tư của bạn bằng cách ẩn thông tin liên hệ cá nhân.
                </p>
              </div>
            );
          }

          const isUser = msg.sender === 'user';
          return (
            <div 
              key={msg.id} 
              className={`${styles.bubbleRow} ${isUser ? styles.userMessage : styles.landlordMessage}`}
              id={`chat-bubble-${msg.id}`}
            >
              <div className={styles.bubble}>
                {msg.text}
              </div>
              
              {/* Placement of precise Vietnamese timestamp metadata */}
              {msg.timestamp && (
                <span className={styles.timestamp}>
                  {msg.timestamp} {msg.statusText ? ` • ${msg.statusText}` : ''}
                </span>
              )}
            </div>
          );
        })}

        {/* Typing mock indicator */}
        {isTyping && (
          <div className={styles.typingStatus}>
            <div className={styles.typingDots}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <span>{landlord.name} đang nhập...</span>
          </div>
        )}
      </div>

      {/* Suggested Icebreaker chips row matching mockup design precisely */}
      <div className={styles.icebreakersRail} id="chat-icebreakers-suggestion-bar">
        <button 
          className={styles.iceChip} 
          onClick={() => handleIcebreakerClick('Phòng có yên tĩnh không?')}
          type="button"
        >
          Phòng có yên tĩnh không?
        </button>
        <button 
          className={styles.iceChip} 
          onClick={() => handleIcebreakerClick('Có cho nuôi thú cưng không?')}
          type="button"
        >
          Có cho nuôi thú cưng?
        </button>
      </div>

      {/* Bottom text input and attachments utility bar */}
      <div className={styles.inputFooterBar}>
        <button 
          className={styles.btnPlusCircle} 
          onClick={() => dispatch(showToast({ message: 'Tính năng tải ảnh đính kèm sắp ra mắt!', type: 'info' }))}
          title="Đính kèm"
          id="btn-chat-plus"
          type="button"
        >
          <PlusCircle size={24} />
        </button>
        
        <form 
          className={styles.textInputWrapper}
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
        >
          <input 
            type="text" 
            placeholder={`Nhắn cho ${landlord.name}...`} 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            id="chat-text-input-box"
            className={styles.chatInput}
          />
        </form>

        <button 
          className={styles.btnSendSubmit} 
          onClick={() => handleSendMessage(inputText)}
          title="Gửi tin nhắn"
          id="btn-chat-send"
          type="button"
        >
          <Send size={16} />
        </button>
      </div>

    </div>
  );
}
