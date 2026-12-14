export const Avatar = ({ name, size = 25 }: { name: string; size?: number }) => (
  <span className="avatar" style={{ width: size, height: size }} aria-hidden>
    {name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}
  </span>
);
