import LinkedInLogo from './LinkedInLogo';
import profilePreview from '../assets/profile-preview.png';

function AuthLayout({ children, title }) {
  return (
    <div className="min-h-screen bg-[#f3f2ef] flex flex-col">
      <header className="px-6 py-4 md:px-12">
        <LinkedInLogo className="h-[34px] w-[84px]" />
      </header>

      <main className="flex-1 flex items-center justify-center px-6 pb-12 md:px-12">
        <div className="w-full max-w-[1128px] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="hidden lg:block">
            <h1 className="text-[56px] leading-[1.1] font-light text-[#8f5849] mb-8 max-w-[480px]">
              Welcome to your professional community
            </h1>
            <div className="max-w-[520px]">
              <img
                src={profilePreview}
                alt="LinkedIn profile preview"
                className="w-full rounded-lg shadow-lg border border-gray-200"
              />
            </div>
          </div>

          <div className="w-full max-w-[400px] mx-auto lg:mx-0 lg:ml-auto">
            <div className="lg:hidden mb-6 text-center">
              <h1 className="text-2xl font-light text-[#8f5849]">
                Welcome to your professional community
              </h1>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 md:p-8">
              {title && (
                <h2 className="text-2xl font-normal text-gray-900 mb-6">{title}</h2>
              )}
              {children}
            </div>
          </div>
        </div>
      </main>

      <footer className="px-6 py-4 md:px-12 text-center">
        <p className="text-xs text-gray-500">
          LinkedIn &copy; {new Date().getFullYear()} &middot; User Agreement &middot; Privacy
          Policy &middot; Community Guidelines &middot; Cookie Policy &middot; Copyright Policy
        </p>
      </footer>
    </div>
  );
}

export default AuthLayout;
