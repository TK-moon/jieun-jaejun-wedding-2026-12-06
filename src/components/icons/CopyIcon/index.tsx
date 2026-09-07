import { faCopy } from '@fortawesome/free-regular-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { FC } from 'react';
import styles from './index.module.css';

interface Props {
  className?: string;
  color?: string;
}

const CopyIcon: FC<Props> = (props) => {
  const { className, color } = props;

  return (
    <FontAwesomeIcon
      icon={faCopy}
      className={[styles.icon, className].filter(Boolean).join(' ')}
      style={color ? { color } : undefined}
      aria-hidden
      focusable="false"
    />
  );
};

export { CopyIcon };
