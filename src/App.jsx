import { useEffect, useRef, useState } from 'react';
import { Heart, MessageCircle, Send, Smile } from 'lucide-react';
import './App.css';

const USERS = ['Alan', 'Bob', 'Carol', 'Dean', 'Elin'];
const COLORS = ['#5077df', '#e58b51', '#9c70ca', '#3c9b83', '#d55b7b'];

const EMOJI_CATEGORIES = {
  '😊 Smileys': [
    '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃',
    '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙',
    '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔',
    '🤐', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥',
    '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮',
    '🤧', '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '😎', '🤓',
    '🧐', '😕', '😟', '🙁', '😮', '😯', '😲', '😳', '🥺', '😦',
    '😧', '😨', '😰', '😥', '😢', '😭', '😱', '😖', '😣', '😞'
  ],
  '👋 Gestures': [
    '👍', '👎', '👏', '🙌', '👐', '🤲', '🤝', '🙏', '✌️', '🤞',
    '🤟', '🤘', '🤙', '👈', '👉', '👆', '👇', '☝️', '👋', '🤚',
    '🖐️', '✋', '🖖', '👌', '🤌', '🤏', '✊', '👊', '🤛', '🤜',
    '✍️', '💅', '🤳', '💪', '🦾', '👂', '👃', '👀', '👁️', '🧠'
  ],
  '❤️ Hearts': [
    '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔',
    '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💟', '💌',
    '💋', '🫀', '🫶', '😻', '🏩', '🌹', '💐', '🌺', '🌸', '🌷'
  ],
  '🎉 Celebrate': [
    '🎉', '🎊', '🎈', '🎂', '🎁', '🏆', '🥇', '🥈', '🥉', '🏅',
    '🎖️', '🎫', '🎟️', '🪄', '🎯', '🎮', '🎲', '🧩', '🎨', '🎭',
    '🎪', '🎤', '🎧', '🎼', '🎹', '🥁', '🎷', '🎺', '🎸', '🪕'
  ],
  '✨ Symbols': [
    '✨', '⭐', '🌟', '💫', '🔥', '💥', '💯', '💢', '💬', '💭',
    '🗯️', '💤', '⚡', '🌈', '☀️', '🌙', '💡', '🔔', '📢', '📌',
    '📍', '🚀', '🛸', '🔮', '🧿', '💎', '👑', '🔑', '🏷️', '📦'
  ],
  '🍔 Food': [
    '☕', '🍵', '🧃', '🥤', '🧋', '🍺', '🍻', '🥂', '🍷', '🍕',
    '🍔', '🍟', '🌭', '🍿', '🥓', '🥞', '🧇', '🧀', '🥗', '🍝',
    '🍜', '🍲', '🍛', '🍣', '🍱', '🥟', '🍰', '🎂', '🧁', '🍦',
    '🍩', '🍪', '🍫', '🍬', '🍭', '🍓', '🍒', '🍎', '🍉', '🥑'
  ]
};

function ChatApp() {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);
  const [selectedEmojiCat, setSelectedEmojiCat] = useState('😊 Smileys');
  const [showMentions, setShowMentions] = useState(false);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  // Use braces so the effect does not return the result of scrollIntoView as a cleanup function
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function sendMessage(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const userIndex = Math.floor(Math.random() * USERS.length);
    const id = (typeof crypto !== 'undefined' && crypto.randomUUID)
      ? crypto.randomUUID()
      : 'msg_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);

    setMessages((current) => [...current, {
      id,
      text,
      user: USERS[userIndex],
      color: COLORS[userIndex],
      time: new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date()),
      likes: 0,
      liked: false,
    }]);
    setDraft('');
    setShowEmoji(false);
    setShowMentions(false);
    inputRef.current?.focus();
  }

  function toggleLike(id) {
    setMessages((all) => all.map((item) => {
      if (item.id !== id) return item;
      const isLiked = !item.liked;
      return {
        ...item,
        liked: isLiked,
        likes: isLiked ? item.likes + 1 : Math.max(0, item.likes - 1),
      };
    }));
  }

  function updateDraft(value) {
    setDraft(value);
    setShowMentions(value.slice(-1) === '@');
  }

  function addMention(user) {
    setDraft((value) => `${value.slice(0, -1)}@${user} `);
    setShowMentions(false);
    inputRef.current?.focus();
  }

  function addEmoji(emoji) {
    setDraft((value) => `${value}${emoji}`);
    inputRef.current?.focus();
  }

  return (
    <main className="page-shell">
      <section className="chat-card" aria-label="Team chat">
        <header className="chat-header">
          <div className="header-icon"><MessageCircle size={21} /></div>
          <div><h1>Team chat</h1><p><span className="online-dot" /> A little space to talk</p></div>
          <div className="header-avatars" aria-label="Five chat participants">
            {USERS.slice(0, 3).map((user, i) => <span key={user} style={{ background: COLORS[i] }}>{user[0]}</span>)}
            <small>+2</small>
          </div>
        </header>

        <div className="thread" aria-live="polite" aria-label="Messages">
          {messages.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><MessageCircle size={26} /></div>
              <h2>Start the conversation</h2>
              <p>Write a message below and say hello to the team.</p>
            </div>
          ) : messages.map((message) => (
            <article className="message" key={message.id}>
              <div className="avatar" style={{ background: message.color }}>{message.user[0]}</div>
              <div className="message-content">
                <div className="message-meta"><strong>{message.user}</strong><time>{message.time}</time></div>
                <div className="bubble-row">
                  <p className="bubble">{message.text}</p>
                  <button className={`like-button ${message.liked ? 'liked' : ''}`} onClick={() => toggleLike(message.id)} aria-label={`Like ${message.user}'s message, ${message.likes} likes`}>
                    <Heart size={16} fill={message.liked ? 'currentColor' : 'none'} /><span>{message.likes}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
          <div ref={bottomRef} />
        </div>

        <form className="composer" onSubmit={sendMessage}>
          <div className="composer-wrap">
            <input ref={inputRef} value={draft} onChange={(event) => updateDraft(event.target.value)} placeholder="Write a message..." aria-label="Write a message" />
            <div className="composer-tools">
              <div className="tool-wrap">
                <button type="button" className="tool-button" aria-label="Choose an emoji" onClick={() => { setShowEmoji(!showEmoji); setShowMentions(false); }}><Smile size={19} /></button>
                {showEmoji && (
                  <div className="popover emoji-popover">
                    <div className="emoji-popover-header">
                      <span className="popover-label">Choose an emoji</span>
                      <button 
                        type="button" 
                        className="emoji-close-btn" 
                        onClick={() => setShowEmoji(false)}
                        aria-label="Close emoji picker"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="emoji-categories">
                      {Object.keys(EMOJI_CATEGORIES).map((cat) => (
                        <button
                          type="button"
                          key={cat}
                          className={`emoji-cat-btn ${selectedEmojiCat === cat ? 'active' : ''}`}
                          onClick={() => setSelectedEmojiCat(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    <div className="emoji-grid-scroll">
                      {EMOJI_CATEGORIES[selectedEmojiCat].map((emoji, index) => (
                        <button 
                          type="button" 
                          key={`${emoji}-${index}`} 
                          onClick={() => addEmoji(emoji)}
                          aria-label={emoji}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <span className="tool-divider" />
              <span className="shortcut">Enter to send</span>
            </div>
            {showMentions && <div className="popover mention-popover"><span className="popover-label">Mention someone</span>{USERS.map((user, i) => <button type="button" key={user} onClick={() => addMention(user)}><span className="mention-avatar" style={{ background: COLORS[i] }}>{user[0]}</span>{user}</button>)}</div>}
          </div>
          <button type="submit" className="send-button" disabled={!draft.trim()}><Send size={17} /><span>Send</span></button>
        </form>
        <footer className="chat-footer">Messages are just for this session.</footer>
      </section>
      <p className="page-caption">A simple, friendly place to catch up.</p>
    </main>
  );
}

export default ChatApp;
