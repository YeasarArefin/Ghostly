'use client';

import { useState } from 'react';
import { PulseLoader } from 'react-spinners';
import io from 'socket.io-client';
import Chats from './Chats';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';

const socket = io.connect('https://money-chat.onrender.com');

const Login = () => {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [joinError, setJoinError] = useState('');

  const handleJoinRoom = () => {
    if (isJoining) {
      return;
    }

    if (name === '' && room === '') {
      alert('Enter Name and Room Code');
    }

    if (name === '') {
      alert('Enter A Name');
    }

    if (room === '') {
      alert('Enter Room Code');
    }

    if (name !== '' && room !== '') {
      setJoinError('');

      const joinPayload = { room, name };

      if (socket.connected) {
        socket.emit('join_room', joinPayload);
        setShowChat(true);
        return;
      }

      setIsJoining(true);

      const onConnect = () => {
        cleanup();
        socket.emit('join_room', joinPayload);
        setShowChat(true);
        setIsJoining(false);
      };

      const onConnectError = () => {
        cleanup();
        setIsJoining(false);
        setJoinError('Server is waking up. Please try again in a few seconds.');
      };

      const cleanup = () => {
        clearTimeout(timeoutId);
        socket.off('connect', onConnect);
        socket.off('connect_error', onConnectError);
      };

      const timeoutId = setTimeout(() => {
        cleanup();
        setIsJoining(false);
        setJoinError('Connection is taking longer than expected. Please try again.');
      }, 12000);

      socket.on('connect', onConnect);
      socket.on('connect_error', onConnectError);
      socket.connect();
    }
  };

  return (
    <div className='container mx-auto px-4 sm:px-6 md:p-0'>
      {!showChat && (
        <div className='flex flex-col gap-y-4 w-full max-w-md h-screen justify-center mx-auto z-20 relative items-center px-4'>
          <div className='w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] absolute opacity-30 filter rounded-full blur-[100px] bg-blue-600 -z-10'></div>
          <Card className='w-full bg-primary/75 border-blue-500/30'>
            <CardContent className='pt-6 space-y-4'>
              <h1 className='text-2xl sm:text-3xl md:text-4xl text-blue-500 mb-2 font-bold text-center italic font-sans'>Ghostly</h1>

              <Input
                disabled={isJoining}
                onChange={(e) => setName(e.target.value)}
                onKeyPress={(e) => e.key == 'Enter' && handleJoinRoom()}
                className='w-full px-4 py-3 border border-blue-500/60 text-white ring-blue-500 bg-primary/80 rounded-lg text-base h-auto'
                type='text'
                placeholder='Your Name'
              />

              <Input
                disabled={isJoining}
                onChange={(e) => setRoom(e.target.value)}
                onKeyPress={(e) => e.key == 'Enter' && handleJoinRoom()}
                className='w-full px-4 py-3 border border-blue-500/60 bg-primary/80 ring-blue-500 rounded-lg text-white text-base h-auto'
                type='text'
                placeholder='Join or Create Room Code'
              />

              <Button
                disabled={isJoining}
                onClick={handleJoinRoom}
                className='w-full px-4 py-3 rounded-lg text-white font-medium text-base h-auto bg-blue-600 hover:bg-blue-500 shadow-lg'
              >
                {isJoining ? (
                  <span className='flex items-center gap-2'>
                    <PulseLoader color='#ffffff' size={6} />
                    Connecting...
                  </span>
                ) : (
                  'Start Chat'
                )}
              </Button>

              {joinError && <p className='text-xs text-red-400 text-center'>{joinError}</p>}

              {isJoining && !joinError && <p className='text-xs text-blue-300 text-center'>Starting server and joining room...</p>}
            </CardContent>
          </Card>
        </div>
      )}

      {showChat && <Chats socket={socket} name={name} room={room} />}
    </div>
  );
};

export default Login;