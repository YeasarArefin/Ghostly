'use client';

import { detectCodeBlocks } from '../../lib/codeDetection';
import CodeBlock from './CodeBlock';

const MessageContent = ({ list }) => {
  if (!list?.message) {
    return null;
  }

  const messageParts = detectCodeBlocks(list.message);
  const hasCodeBlock = messageParts.some((part) => part.type === 'codeblock');

  const messageContainerClass =
    list?.author === 'System'
      ? 'system bg-red-600'
      : hasCodeBlock
        ? 'mx-3 sm:mx-5 max-w-[95%] sm:max-w-[90%] md:max-w-[85%]'
        : 'mx-3 sm:mx-5 text-sm sm:text-lg px-3 sm:px-4 py-2 bg-blue-700 text-white rounded-3xl max-w-[85%] sm:max-w-[80%]';

  return (
    <div className={messageContainerClass}>
      {hasCodeBlock ? (
        <div className='message-with-code'>
          {messageParts.map((part, index) => {
            if (part.type === 'codeblock') {
              return (
                <CodeBlock
                  key={index}
                  code={part.content}
                  language={part.language}
                  isAutoDetected={part.isAutoDetected}
                />
              );
            }

            if (part.type === 'inlinecode') {
              return (
                <code
                  key={index}
                  className='bg-gray-800 text-yellow-300 px-1 py-0.5 rounded text-sm font-mono'
                >
                  {part.content}
                </code>
              );
            }

            return (
              <div
                key={index}
                className='text-sm sm:text-lg px-3 sm:px-4 py-2 bg-blue-700 text-white rounded-3xl break-words whitespace-pre-wrap mb-2'
              >
                {part.content}
              </div>
            );
          })}
        </div>
      ) : (
        <div id='big' className='break-words whitespace-pre-wrap'>
          {list.message}
        </div>
      )}
    </div>
  );
};

export default MessageContent;