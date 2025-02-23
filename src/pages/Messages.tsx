import React, { useState } from 'react';
import { Search, Send, Phone, Video, MoreVertical, User } from 'lucide-react';

interface Message {
  id: number;
  senderId: number;
  content: string;
  timestamp: string;
  read: boolean;
}

interface Chat {
  id: number;
  user: {
    name: string;
    image: string;
    online: boolean;
  };
  lastMessage: string;
  timestamp: string;
  unread: number;
}

const chats: Chat[] = [
  {
    id: 1,
    user: {
      name: "Mystic Luna",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150",
      online: true
    },
    lastMessage: "Thank you for the reading! It was very insightful.",
    timestamp: "5 min ago",
    unread: 2
  },
  {
    id: 2,
    user: {
      name: "Celestial Sarah",
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=150&h=150",
      online: true
    },
    lastMessage: "Your next session is scheduled for tomorrow at 2 PM.",
    timestamp: "2 hours ago",
    unread: 0
  },
  {
    id: 3,
    user: {
      name: "Aura Alice",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150",
      online: false
    },
    lastMessage: "I'll prepare a special crystal grid for our next session.",
    timestamp: "Yesterday",
    unread: 0
  }
];

const messages: Message[] = [
  {
    id: 1,
    senderId: 1,
    content: "Thank you for the reading! It was very insightful.",
    timestamp: "5 min ago",
    read: true
  },
  {
    id: 2,
    senderId: 2,
    content: "You're welcome! I'm glad I could help provide clarity.",
    timestamp: "4 min ago",
    read: true
  },
  {
    id: 3,
    senderId: 1,
    content: "I have another question about my career path.",
    timestamp: "3 min ago",
    read: false
  },
  {
    id: 4,
    senderId: 1,
    content: "When would be a good time to schedule another session?",
    timestamp: "2 min ago",
    read: false
  }
];

const ChatList = ({ chats, selectedChat, onSelectChat }: {
  chats: Chat[];
  selectedChat: number;
  onSelectChat: (id: number) => void;
}) => {
  return (
    <div className="space-y-2">
      {chats.map(chat => (
        <button
          key={chat.id}
          className={`w-full p-4 rounded-lg flex items-center gap-4 transition-colors ${
            selectedChat === chat.id
              ? 'bg-pink-600/20'
              : 'hover:bg-black/40'
          }`}
          onClick={() => onSelectChat(chat.id)}
        >
          <div className="relative">
            <img
              src={chat.user.image}
              alt={chat.user.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            {chat.user.online && (
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-black" />
            )}
          </div>
          <div className="flex-1 text-left">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-semibold">{chat.user.name}</h3>
              <span className="text-white/60 text-sm">{chat.timestamp}</span>
            </div>
            <p className="text-white/60 text-sm truncate">{chat.lastMessage}</p>
          </div>
          {chat.unread > 0 && (
            <div className="bg-pink-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
              {chat.unread}
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

const ChatWindow = ({ chatId }: { chatId: number }) => {
  const [newMessage, setNewMessage] = useState("");
  const chat = chats.find(c => c.id === chatId);

  if (!chat) return null;

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src={chat.user.image}
            alt={chat.user.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold">{chat.user.name}</h3>
            <p className="text-white/60 text-sm">
              {chat.user.online ? 'Online' : 'Offline'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-black/40 rounded-full">
            <Phone size={20} />
          </button>
          <button className="p-2 hover:bg-black/40 rounded-full">
            <Video size={20} />
          </button>
          <button className="p-2 hover:bg-black/40 rounded-full">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex ${message.senderId === 1 ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-[70%] p-4 rounded-lg ${
                message.senderId === 1
                  ? 'bg-black/40'
                  : 'bg-pink-600/20'
              }`}
            >
              <p className="mb-1">{message.content}</p>
              <p className="text-white/60 text-xs">{message.timestamp}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 p-3 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button className="btn-primary p-3 rounded-lg">
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredChats = chats.filter(chat =>
    chat.user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-black/60 backdrop-blur-sm rounded-lg min-h-[600px] grid grid-cols-1 md:grid-cols-3">
        <div className="border-r border-white/10">
          <div className="p-4">
            <h2 className="text-2xl mb-4">Messages</h2>
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full p-3 pl-10 rounded-lg bg-black/40 border border-pink-500/30 text-white placeholder-white/50 focus:outline-none focus:border-pink-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50" size={20} />
            </div>
            <ChatList
              chats={filteredChats}
              selectedChat={selectedChat}
              onSelectChat={setSelectedChat}
            />
          </div>
        </div>
        <div className="col-span-2">
          <ChatWindow chatId={selectedChat} />
        </div>
      </div>
    </div>
  );
};

export default Messages;