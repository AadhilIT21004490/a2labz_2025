'use client';
import { Icon } from '@iconify/react';

/** Icon for server components: the icon package only runs in client ones. */
export default function ClientIcon(props) {
  return <Icon {...props} />;
}
