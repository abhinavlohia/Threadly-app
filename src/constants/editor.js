import { Bold, Italic, List, ListOrdered, Quote, Code, Plus, Mic, Smile } from 'lucide-react';

export const TOOLBAR_BUTTONS = [
    { icon: Bold, label: 'Bold' },
    { icon: Italic, label: 'Italic' },
];

export const LIST_BUTTONS = [
    { icon: List, label: 'Bullet List' },
    { icon: ListOrdered, label: 'Numbered List' },
];

export const FORMAT_BUTTONS = [
    { icon: Quote, label: 'Quote' },
    { icon: Code, label: 'Code' },
];

export const ACTION_BUTTONS = [
    { icon: Plus, label: 'Add' },
    { icon: Mic, label: 'Voice' },
    { icon: Smile, label: 'Emoji' },
];

export const TOOLBAR_SECTIONS = [
    { buttons: TOOLBAR_BUTTONS, withDivider: true },
    { buttons: LIST_BUTTONS, withDivider: true },
    { buttons: FORMAT_BUTTONS, withDivider: false },
];
