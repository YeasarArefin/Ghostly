'use client';

import { PulseLoader } from 'react-spinners';
import { Badge } from '../ui/badge';

const ChatHeader = ({ name, room, typingUsers }) => {
  return (
    <div className='fixed top-0 left-0 right-0 z-20 bg-primary/75 backdrop-blur-md border-b border-gray-700/70 p-2 sm:p-3'>
      <div className='max-w-4xl mx-auto rounded-lg border border-blue-500/15 bg-primary/70 px-3 py-2 shadow-md'>
        <div className='text-center font-semibold mb-2'>
          <span className='font-sans italic text-lg sm:text-xl font-bold text-blue-500 tracking-wide'>Ghostly</span>
          <p className='text-[11px] text-white/85 leading-none mt-1'>
            By{' '}
            <a
              target='_blank'
              className='underline underline-offset-2 hover:text-blue-400 transition-colors'
              href='https://github.com/YeasarArefin'
              rel='noreferrer'
            >
              YeasarArefin
            </a>
          </p>
        </div>

        <div className='block sm:hidden space-y-1'>
          <div className='flex justify-between items-center text-gray-200'>
            <p className='text-xs'>
              <span className='font-bold'>User:</span> {name}
            </p>
            <p className='text-xs'>
              <span className='font-bold'>Room:</span>
              <Badge variant='outline' className='text-blue-500 ml-1 border-blue-500/50 bg-transparent px-2 py-0'>
                {room}
              </Badge>
            </p>
          </div>
          {typingUsers.length > 0 && (
            <div className='text-white flex items-center justify-center gap-x-2 text-xs'>
              <h1 className='font-semibold'>{typingUsers.join(', ')}</h1>
              <h1>{typingUsers.length > 1 ? 'are' : 'is'} typing</h1>
              <PulseLoader color='#ffffff' size={3} />
            </div>
          )}
        </div>

        <div className='hidden sm:grid grid-cols-3 items-center text-gray-200 gap-x-2'>
          <p className='text-xs'>
            <span className='font-bold'>User:</span> {name}
          </p>
          <div className='text-xs text-center flex justify-center items-center min-h-4'>
            {typingUsers.length > 0 && (
              <div className='text-white flex items-center justify-center gap-x-2'>
                <h1 className='font-semibold'>{typingUsers.join(', ')}</h1>
                <h1>{typingUsers.length > 1 ? 'are' : 'is'} typing</h1>
                <PulseLoader color='#ffffff' size={4} />
              </div>
            )}
          </div>
          <p className='flex justify-end gap-x-1 text-xs'>
            <span className='font-bold'>Room:</span>
            <Badge variant='outline' className='text-blue-500 border-blue-500/50 bg-transparent px-2 py-0'>
              {room}
            </Badge>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;