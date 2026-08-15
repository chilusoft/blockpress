type LoadingSpinnerProps = {
  label?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
};

const sizeClass = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-[3px]',
  lg: 'h-10 w-10 border-4',
} as const;

const LoadingSpinner = ({
  label = 'Loading…',
  className = '',
  size = 'md',
}: LoadingSpinnerProps) => (
  <div
    className={`flex flex-col items-center justify-center gap-3 py-16 text-center ${className}`}
    role="status"
    aria-live="polite"
    aria-busy="true"
    aria-label={label}
  >
    <span
      className={`${sizeClass[size]} animate-spin rounded-full border-navy-200 border-t-gold`}
      aria-hidden
    />
    <p className="text-sm font-medium text-gray-500">{label}</p>
  </div>
);

export default LoadingSpinner;
