'use client';

import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import ChatComposer from './chat/ChatComposer';
import ChatHeader from './chat/ChatHeader';
import MessagesArea from './chat/MessagesArea';

const Chats = ({ socket, name, room }) => {
  const [message, setMessage] = useState('');
  const [messageList, setMessageList] = useState([]);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [imageFile, setImageFile] = useState({});
  const [saveImageLoading, setImageSaveLoading] = useState(false);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [file, setFile] = useState({});
  const [saveFileLoading, setFileSaveLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUsers, setTypingUsers] = useState([]);

  const messageRef = useRef('');

  const handleTyping = () => {
    socket.emit('typing', { room, name });
    setTimeout(() => {
      socket.emit('stop_typing', { room, name });
    }, 2000);
  };

  const sendMessage = async () => {
    if (message.trim() !== '') {
      const msgData = {
        room,
        message,
        author: name,
        time: new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true }),
      };

      await socket.emit('send_message', msgData);
      setMessageList((list) => [...list, msgData]);

      messageRef.current.value = '';
      setMessage('');

      if (messageRef.current) {
        messageRef.current.style.height = '44px';
      }
    }
  };

  const handleImageUpload = async () => {
    setImageSaveLoading(true);
    const formData = new FormData();
    formData.append('image', imageFile);
    const { data, status } = await axios.post('https://api.imgbb.com/1/upload?key=812929724c8729ffb138047a50fb0851', formData);
    if (status === 200) {
      const uploadedImage = data.data.image.url;
      const msgData = {
        room,
        message,
        pic: uploadedImage,
        author: name,
        time: new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true }),
      };
      await socket.emit('send_message', msgData);
      setMessageList((list) => [...list, msgData]);
      setImageFile({});
      setImageSaveLoading(false);
    }
  };

  const handleFileUpload = async () => {
    const reader = new FileReader();
    reader.readAsArrayBuffer(file);
    reader.onload = async () => {
      const fileBuffer = reader.result;

      const msgData = {
        room,
        file: fileBuffer,
        filename: file.name,
        author: name,
      };

      await socket.emit('send_file', msgData);
      const url = URL.createObjectURL(file);
      setMessageList((list) => [
        ...list,
        {
          author: name,
          filename: file.name,
          fileUrl: url,
          time: new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true }),
        },
      ]);
      setFile({});
      setShowFileUpload(false);
    };
  };

  useEffect(() => {
    socket.on('receive_message', (data) => {
      setMessageList((list) => [...list, data]);
    });

    socket.on('receive_file', (data) => {
      const byteCharacters = atob(data.file);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/octet-stream' });
      const url = URL.createObjectURL(blob);

      setMessageList((list) => [
        ...list,
        {
          author: data.author,
          filename: data.filename,
          fileUrl: url,
          time: new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true }),
        },
      ]);
    });

    socket.on('message', (data) => {
      setMessageList((list) => [...list, data]);
    });

    socket.on('typing', (user) => {
      setTypingUsers((prevUsers) => [...new Set([...prevUsers, user.name])]);
    });

    socket.on('stop_typing', (user) => {
      setTypingUsers((prevUsers) => prevUsers.filter((u) => u !== user.name));
    });
  }, [socket]);

  return (
    <div className='min-h-screen flex flex-col'>
      <ChatHeader name={name} room={room} typingUsers={typingUsers} />

      <div className='lg:w-[600px] lg:h-[600px] md:w-[300px] md:h-[300px] w-[200px] h-[200px] -rotate-45 fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-30 filter rounded-full blur-[100px] bg-blue-600 pointer-events-none'></div>

      <MessagesArea messageList={messageList} name={name} />

      <ChatComposer
        messageRef={messageRef}
        setMessage={setMessage}
        sendMessage={sendMessage}
        handleTyping={handleTyping}
        saveImageLoading={saveImageLoading}
        saveFileLoading={saveFileLoading}
        showFileUpload={showFileUpload}
        setShowFileUpload={setShowFileUpload}
        showImageUpload={showImageUpload}
        setShowImageUpload={setShowImageUpload}
        setImageFile={setImageFile}
        file={file}
        setFile={setFile}
        handleFileUpload={handleFileUpload}
        imageFile={imageFile}
        handleImageUpload={handleImageUpload}
      />
    </div>
  );
};

export default Chats;