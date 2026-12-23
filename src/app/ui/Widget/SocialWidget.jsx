import React from 'react'
import { Icon } from '@iconify/react';
import socialLinks from '@/data/socialLinks.json';
import Div from '../Div';

export default function SocialWidget() {
  return (
    <Div className="cs-social_btns cs-style1">
      {socialLinks.map(({ name, icon, href }) => (
        <a
          key={name}
          href={href}
          className="cs-center"
          aria-label={name}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon icon={icon} />
        </a>
      ))}
    </Div>
  )
}
