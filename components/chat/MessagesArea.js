'use client';

import ScrollToBottom from 'react-scroll-to-bottom';
import MessageItem from './MessageItem';

const MessagesArea = ({ messageList, name }) => {
  return (
    <div className='flex-1 overflow-hidden relative pt-20 pb-20 sm:pt-24 sm:pb-24 md:pt-24 md:pb-28'>
      <ScrollToBottom className='h-full p-3 sm:p-4 overflow-y-auto'>
        <div>
          {messageList.map((list, index) => (
            <MessageItem key={index} list={list} name={name} />
          ))}
        </div>
      </ScrollToBottom>
    </div>
  );
};

export default MessagesArea;