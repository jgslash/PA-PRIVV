import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import socket from '../socket/socket.js';
import soundManager from '../utils/sound.js';

const Chatroom = () => {
  const [isOpen, setIsOpen] = useState(false);
  const chatInput = useRef(null);
  const chatboxMessages = useRef(null);
  const [chatMessages, setChatMessages] = useState([]);

  const handleSubmit = () => {
    let msg = chatInput.current.value;
    chatInput.current.value = "";
    socket.emit('sendMsg', { msg: msg });
  }

  const Message = ({ msg, username, country }) => {
    return (
      <div className="chat-msg"><div className={`flag flag-${country}`}></div><p><b>{username}:</b> {msg}</p></div>
    )
  }

  function addChatMessage(msg, username, country) {
    setChatMessages((prevMessages) => [...prevMessages, { msg: msg, username: username, country: country }]);
  }

  useEffect(() => {
    addEventListener("keyup", function (event) {
      if (event.key === "Enter") {
        handleSubmit();
      }
    });

    socket.on('receiveMsg', (arg) => {
      const { msg, username, country } = arg;
      addChatMessage(msg, username, country);
    });

    return () => {
      socket.off('receiveMsg');
    };
  }, []);

  useEffect(() => {
    const chatboxMsgs = chatboxMessages.current;
    if (chatboxMsgs) {
      if (Math.ceil(chatboxMsgs.scrollHeight - chatboxMsgs.scrollTop) <= chatboxMsgs.clientHeight + 30) {
        chatboxMsgs.scrollTop = chatboxMsgs.scrollHeight;
      }
    }
  }, [chatMessages]);

  const handleChatToggle = () => {
    soundManager.play('chatToggle');
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button className="ui-button chatroom-btn" onClick={handleChatToggle}>
        <MessageSquare size={28} color="currentColor" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbox"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
          >
            <div id="chatbox-header">
              <p>Main - Chatroom</p>
            </div>
            <div id="chatbox-messages" ref={chatboxMessages}>
              {chatMessages.map((chat, index) => (
                <Message user="John Doe" msg={chat.msg} username={chat.username} country={chat.country} key={index} />
              ))}
            </div>
            <div id="chatbox-footer">
              <input id="chat-input" ref={chatInput} type="text" placeholder="Say something..."></input>
              <button onClick={handleSubmit} id="chat-send-btn">Send</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Chatroom;