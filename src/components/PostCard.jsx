/** @jsxImportSource @emotion/react */
import { memo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Button from './Button';
import { POST_ACTIONS } from '../constants/postActions';
import { 
  container, 
  userInfo, 
  avatar, 
  userDetails, 
  username, 
  timestamp, 
  content, 
  emoji, 
  text, 
  actions 
} from '../styles/postCard.styles';

const PostCard = ({ post, onRequireAuth }) => {
  const { user } = useAuth();

  const handleAction = (label) => {
    if (!user) {
      onRequireAuth();
    } else {
      alert(`${label} - Function not implemented`);
    }
  };

  return (
    <div css={container}>
      <div css={userInfo}>
        <img
          css={avatar}
          src={post.userAvatar}
          alt={post.userName}
        />
        <div css={userDetails}>
          <div css={username}>{post.userName}</div>
          <div css={timestamp}>{post.timestamp}</div>
        </div>
      </div>

      <div css={content}>
        <span css={emoji}>{post.emoji}</span>
        <p css={text}>{post.content}</p>
      </div>

      <div css={actions}>
        {POST_ACTIONS.map(({ icon: Icon, label, count }) => (
          <Button
            key={label}
            variant="secondary"
            icon={<Icon size={18} />}
            onClick={() => handleAction(label)}
          >
            {count}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default memo(PostCard);
