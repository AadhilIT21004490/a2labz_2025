import React from 'react';
import Div from '../Div';

// Trimmed, web-sized copies of the originals in /images/clients
const clientLogos = [
  { file: 'vantek', name: 'Vantek', width: 440, height: 101 },
  { file: 'acl', name: 'ACL Academy', width: 229, height: 220 },
  { file: 'crest', name: 'Crestpoint', width: 319, height: 220 },
  { file: 'aiva', name: 'Aiva Kitchen', width: 214, height: 220 },
  { file: 'iblack', name: 'iBlack', width: 440, height: 183 },
  { file: 'ips', name: 'Integrated Project Solutions', width: 440, height: 124 },
  { file: 'al-thario', name: 'Al Thario Technologies', width: 227, height: 220 },
  { file: 'awa', name: 'AWA Industries', width: 421, height: 220 },
  { file: 'lords', name: 'Lords', width: 164, height: 220 },
  { file: 'wh', name: 'Wood of Haven', width: 364, height: 220 },
];

const half = Math.ceil(clientLogos.length / 2);
const rows = [clientLogos.slice(0, half), clientLogos.slice(half)];

// Give wide and tall logos the same area so none looks bigger than the others
const displayWidth = ({ width, height }) => {
  const ratio = width / height;
  return Math.round(Math.min(Math.sqrt(8800 * ratio), 92 * ratio));
};

export default function LogoList() {
  return (
    <Div className="cs-logo_showcase">
      {rows.map((logos, row) => (
        <Div className="cs-logo_row" key={row}>
          {/* The second copy makes the loop seamless */}
          {[false, true].map(isCopy => (
            <ul className="cs-logo_group" aria-hidden={isCopy} key={String(isCopy)}>
              {logos.map(logo => (
                <li className="cs-logo_card" key={logo.file}>
                  <img
                    src={`/images/clients/web/${logo.file}.webp`}
                    alt={isCopy ? '' : logo.name}
                    width={logo.width}
                    height={logo.height}
                    style={{ '--logo-width': `${displayWidth(logo)}px` }}
                  />
                </li>
              ))}
            </ul>
          ))}
        </Div>
      ))}
    </Div>
  );
}
