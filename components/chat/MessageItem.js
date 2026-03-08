'use client';

import { FaRegFileLines } from 'react-icons/fa6';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';
import MessageContent from './MessageContent';

const MessageItem = ({ list, name }) => {
  return (
    <div className={name === list?.author ? 'me' : 'you'}>
      {list?.pic && (
        <div className='px-3 sm:px-5'>
          <img
            className='w-full max-w-[200px] sm:max-w-[300px] shadow-lg rounded-lg cursor-pointer hover:opacity-90 transition-opacity'
            src={list?.pic}
            alt='pic'
            onClick={() => window.open(list?.pic, '_blank')}
          />
        </div>
      )}

      {list?.fileUrl && (
        <div className={list?.author === 'System' ? 'system bg-red-600' : 'mx-3 sm:mx-5 text-base sm:text-lg bg-blue-700 text-white rounded-xl max-w-[90%] sm:max-w-[85%]'}>
          <Card className='flex items-center gap-x-2 sm:gap-x-5 py-2 bg-gray-700/90 px-3 sm:px-4 rounded-lg border-2 border-slate-700 text-white shadow-lg'>
            <div className='flex-shrink-0'>
              <FaRegFileLines className='text-sm sm:text-base' />
            </div>
            <a
              href={list.fileUrl}
              download={list.filename}
              className='hover:underline text-sm sm:text-base font-medium truncate flex-1 min-w-0'
              title={list.filename}
            >
              {list.filename}
            </a>
            {list.fileSize && (
              <Badge variant='secondary' className='text-xs sm:text-sm flex-shrink-0 bg-slate-800 text-white'>
                {list.fileSize}
              </Badge>
            )}
          </Card>
        </div>
      )}

      <MessageContent list={list} />

      <div className='flex items-center gap-x-2 text-xs mt-1 mx-4 sm:mx-6 text-white opacity-75'>
        <Badge variant='outline' className='font-semibold text-xs sm:text-sm truncate max-w-[100px] sm:max-w-none border-white/30 bg-white/5 text-white'>
          {list?.author}
        </Badge>
        <p className='text-xs flex-shrink-0 text-white/80'>{list?.time}</p>
      </div>
    </div>
  );
};

export default MessageItem;