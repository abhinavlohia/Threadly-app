/** @jsxImportSource @emotion/react */
import Button from './Button';

const ToolbarGroup = ({ buttons, onToolClick }) => {
  return (
    <>
      {buttons.map(({ icon: Icon, label, color }) => (
        <Button
          key={label}
          variant="ghost"
          icon={<Icon size={18} color={color} />}
          onClick={() => onToolClick(label)}
          aria-label={label}
        />
      ))}
    </>
  );
};

export default ToolbarGroup;
