function LinkedInLogo({ className = '', size = 'default' }) {
  const textSize = size === 'nav' ? 'text-xl' : 'text-[32px]';
  const inSize = size === 'nav' ? 'text-lg' : 'text-[28px]';

  return (
    <div className={`flex items-center ${className}`} aria-label="LinkedIn">
      <span className={`text-[#0a66c2] ${textSize} font-bold tracking-tight leading-none`}>
        Linked
        <span
          className={`inline-flex items-center justify-center bg-[#0a66c2] text-white ${inSize} font-bold rounded-[4px] px-[3px] pb-[2px] ml-[1px] leading-none`}
        >
          in
        </span>
      </span>
    </div>
  );
}

export default LinkedInLogo;
