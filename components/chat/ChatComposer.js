'use client';

import { FiSend } from 'react-icons/fi';
import { IoImageOutline } from 'react-icons/io5';
import { MdAttachFile } from 'react-icons/md';
import { RxCross2 } from 'react-icons/rx';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

const ChatComposer = ({
    messageRef,
    setMessage,
    sendMessage,
    handleTyping,
    saveImageLoading,
    saveFileLoading,
    showFileUpload,
    setShowFileUpload,
    showImageUpload,
    setShowImageUpload,
    setImageFile,
    file,
    setFile,
    handleFileUpload,
    imageFile,
    handleImageUpload,
}) => {
    return (
        <div className='fixed bottom-0 left-0 right-0 z-20 bg-primary/70 backdrop-blur-md border-t border-gray-700/80 p-3 sm:p-4'>
            <div className='max-w-4xl mx-auto'>
                <Card className='flex items-end border border-gray-800 rounded-xl overflow-hidden bg-primary/80 shadow-xl'>
                    <Textarea
                        disabled={saveImageLoading}
                        ref={messageRef}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                sendMessage();
                            }
                        }}
                        className='px-3 sm:px-4 py-2 sm:py-3 outline-none w-full border-0 rounded-r-none rounded-bl-xl text-white text-sm sm:text-base resize-none overflow-auto min-h-[44px] max-h-[120px] bg-primary/70'
                        onChange={(e) => {
                            setMessage(e.target.value);
                            handleTyping();
                            e.target.style.height = 'auto';
                            e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                        }}
                        placeholder='Type a message...'
                        rows='1'
                        style={{ minHeight: '44px', maxHeight: '120px' }}
                    />

                    <Button
                        type='button'
                        disabled={saveFileLoading}
                        onClick={() => {
                            setShowFileUpload(!showFileUpload);
                            if (showImageUpload) {
                                setShowImageUpload(!showImageUpload);
                                setImageFile({});
                            }
                        }}
                        variant='ghost'
                        className='border-l border-gray-800 py-2 px-2 sm:px-3 min-w-[44px] min-h-[44px] flex items-center justify-center self-end rounded-none bg-transparent hover:bg-white/5 text-blue-400'
                    >
                        <MdAttachFile className='text-xl sm:text-2xl font-bold text-blue-500' />
                    </Button>

                    <Button
                        type='button'
                        disabled={saveImageLoading}
                        onClick={() => {
                            setShowImageUpload(!showImageUpload);
                            if (showFileUpload) {
                                setShowFileUpload(!showFileUpload);
                                setFile({});
                            }
                        }}
                        variant='ghost'
                        className='border-l border-gray-800 py-2 px-2 sm:px-3 min-w-[44px] min-h-[44px] flex items-center justify-center self-end rounded-none bg-transparent hover:bg-white/5 text-blue-400'
                    >
                        <IoImageOutline className='text-xl sm:text-2xl font-bold text-blue-500' />
                    </Button>

                    <Button
                        type='button'
                        disabled={saveImageLoading}
                        onClick={sendMessage}
                        variant='ghost'
                        className='rounded-br-xl border-l border-gray-800 py-2 px-2 sm:px-3 min-w-[44px] min-h-[44px] flex items-center justify-center self-end bg-blue-600 hover:bg-blue-500 text-white'
                    >
                        <FiSend className='text-xl sm:text-2xl text-white' />
                    </Button>
                </Card>

                {showFileUpload && (
                    <Card className='flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between mt-3 sm:mt-5 p-3 sm:p-4 border border-gray-800 rounded-xl bg-primary/85 shadow-lg'>
                        <div className='flex-1'>
                            <Input
                                type='file'
                                accept='.txt,.pdf,.html,.css,.js,.jsx,.ts,.tsx,.java,.py,.cpp,.c,.doc,.ppt,.zip,.rar,.mp3,.mp4,.mkv'
                                onChange={(e) => setFile(e.target.files[0])}
                                className='block w-full text-sm text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-800 file:text-blue-600 h-auto'
                            />
                        </div>
                        <div className='flex gap-2 justify-end sm:justify-start'>
                            {!file?.name && (
                                <Button
                                    type='button'
                                    className='px-3 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-500 transition-colors flex items-center justify-center min-w-[44px]'
                                    onClick={() => setShowFileUpload(!showFileUpload)}
                                >
                                    <RxCross2 />
                                </Button>
                            )}
                            {file?.name && (
                                <Button
                                    type='button'
                                    disabled={saveFileLoading}
                                    className='px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 transition-colors text-sm font-medium shadow-md'
                                    onClick={handleFileUpload}
                                >
                                    {saveFileLoading ? 'Sending...' : 'Send'}
                                </Button>
                            )}
                        </div>
                    </Card>
                )}

                {showImageUpload && (
                    <Card className='flex flex-col sm:flex-row gap-3 sm:gap-4 justify-between mt-3 sm:mt-5 p-3 sm:p-4 border border-gray-800 rounded-xl bg-primary/85 shadow-lg'>
                        <div className='flex-1'>
                            <Input
                                type='file'
                                accept='image/*'
                                onChange={(e) => setImageFile(e.target.files[0])}
                                className='block w-full text-sm text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-800 file:text-blue-600 h-auto'
                            />
                        </div>
                        <div className='flex gap-2 justify-end sm:justify-start'>
                            {!imageFile?.name && (
                                <Button
                                    type='button'
                                    className='px-3 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-500 transition-colors flex items-center justify-center min-w-[44px]'
                                    onClick={() => setShowImageUpload(!showImageUpload)}
                                >
                                    <RxCross2 />
                                </Button>
                            )}
                            {imageFile?.name && (
                                <Button
                                    type='button'
                                    disabled={saveImageLoading}
                                    className='px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 transition-colors text-sm font-medium shadow-md'
                                    onClick={handleImageUpload}
                                >
                                    {saveImageLoading ? 'Uploading...' : 'Send'}
                                </Button>
                            )}
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default ChatComposer;