type MessengerIconProps = {
  name: 'telegram' | 'max' | string;
};

export function MessengerIcon({ name }: MessengerIconProps) {
  if (name === 'telegram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path
          fill="currentColor"
          d="M17.4 7.3 6.7 11.4c-.7.3-.7.6-.1.8l2.7.9.9 2.9c.2.5.1.7.5.7.3 0 .4-.1.6-.3l1.4-1.4 2.8 2.1c.5.3.8.1 1-.6l1.6-8.4c.2-.9-.3-1.3-.9-1z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path
        fill="currentColor"
        d="M7.2 16.6V7.6h2.1l2.7 4.6 2.7-4.6h2.1v9h-1.8V10.4l-2.4 4h-1.2l-2.4-4v6.2H7.2z"
      />
    </svg>
  );
}
