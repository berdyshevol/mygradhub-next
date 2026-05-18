interface WordmarkProps {
  size?: number;
}

export function Wordmark({ size = 20 }: WordmarkProps) {
  return (
    <div className="mg-topbar__wordmark" style={{ fontSize: size }}>
      MyGrad<em>Hub</em>
    </div>
  );
}
