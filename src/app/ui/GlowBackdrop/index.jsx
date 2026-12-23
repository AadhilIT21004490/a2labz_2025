import Div from '../Div';

/** Soft coloured light behind glass cards. The parent needs position: relative. */
export default function GlowBackdrop() {
  return (
    <Div className="cs-glow_backdrop" aria-hidden="true">
      <span />
      <span />
      <span />
    </Div>
  );
}
