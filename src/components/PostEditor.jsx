/** @jsxImportSource @emotion/react */
import { useState } from 'react';
import { Trash2, Smile } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from './Button';
import ToolbarGroup from './ToolbarGroup';
import { TOOLBAR_SECTIONS, ACTION_BUTTONS } from '../constants/editor';
import { 
  container, 
  toolbar, 
  select, 
  spacer, 
  divider, 
  inputArea, 
  textarea, 
  actions, 
  actionButtons 
} from '../styles/postEditor.styles';

const PostEditor = ({ onRequireAuth, onPublish }) => {
  const [content, setContent] = useState('');
  const { user } = useAuth();

  const handleFocus = () => {
    if (!user) {
      onRequireAuth();
    }
  };

  const handlePublish = () => {
    if (user && content.trim()) {
      onPublish(content);
      setContent('');
    }
  };

  const handleToolClick = (label) => {
    alert(`${label} - Function not implemented`);
  };

  return (
    <div css={container}>
      <div css={toolbar}>
        <select css={select} onChange={(e) => handleToolClick(e.target.value)}>
          <option>Paragraph</option>
          <option>Heading 1</option>
          <option>Heading 2</option>
        </select>

        {TOOLBAR_SECTIONS.map((section, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ToolbarGroup buttons={section.buttons} onToolClick={handleToolClick} />
            {section.withDivider && <div css={divider} />}
          </div>
        ))}

        <div css={spacer} />

        <Button
          variant="ghost"
          icon={<Trash2 size={18} color="#ef4444" />}
          onClick={() => handleToolClick('Clear')}
          aria-label="Clear"
        />
      </div>

      <div css={inputArea}>
        <Button
          variant="textboxIcon"
          icon={<Smile size={18} />}
          onClick={() => handleToolClick('Emoji')}
          aria-label="Emoji"
        />
        <textarea
          css={textarea}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onFocus={handleFocus}
          placeholder="How are you feeling today?"
        />
      </div>

      <div css={actions}>
        <div css={actionButtons}>
          {ACTION_BUTTONS.map(({ icon: Icon, label }) => (
            <Button
              key={label}
              variant="icon"
              icon={<Icon size={20} />}
              onClick={() => handleToolClick(label)}
              aria-label={label}
            />
          ))}
        </div>

        <Button
          variant="primary"
          onClick={handlePublish}
          disabled={!content.trim()}
        >
          Publish
        </Button>
      </div>
    </div>
  );
};

export default PostEditor;
