import { useAuth } from '../context/AuthContext';

function Feed() {
  const { user } = useAuth();

  return (
    <section className="space-y-2">
      <div className="bg-white rounded-lg border border-gray-300 p-3">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-12 h-12 rounded-full bg-[#0a66c2] text-white text-sm font-bold flex items-center justify-center shrink-0">
            {user?.firstName?.[0]}
            {user?.lastName?.[0]}
          </div>
          <button
            type="button"
            className="flex-1 text-left px-4 py-3 border border-gray-400 rounded-full text-sm text-gray-500 hover:bg-gray-50 transition-colors"
          >
            Start a post
          </button>
        </div>
        <div className="flex justify-around border-t border-gray-200 pt-2">
          {[
            { label: 'Video', color: 'text-green-700' },
            { label: 'Photo', color: 'text-blue-700' },
            { label: 'Write article', color: 'text-orange-700' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              className={`flex items-center gap-1.5 px-2 py-1 text-sm font-semibold ${item.color} hover:bg-gray-50 rounded`}
            >
              <span className="w-5 h-5 bg-current opacity-20 rounded" />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <FeedPost
        name="LinkedIn"
        headline="Official Page · 1,234,567 followers"
        time="2h"
        content="Welcome to your professional community! Share updates, connect with peers, and grow your career."
      />

      <FeedPost
        name="Tech Community"
        headline="Technology · 50,000 followers"
        time="5h"
        content="🚀 Java Backend Developers: Spring Boot, Microservices, and REST APIs are in high demand. Keep building!"
      />
    </section>
  );
}

function FeedPost({ name, headline, time, content }) {
  return (
    <article className="bg-white rounded-lg border border-gray-300 overflow-hidden">
      <div className="p-3 flex items-start gap-2">
        <div className="w-12 h-12 rounded-full bg-gray-300 shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-900 leading-tight">{name}</p>
          <p className="text-xs text-gray-500 truncate">{headline}</p>
          <p className="text-xs text-gray-500">{time} · 🌐</p>
        </div>
        <button type="button" className="ml-auto text-gray-500 text-xl leading-none">
          ···
        </button>
      </div>
      <p className="px-3 pb-3 text-sm text-gray-800 leading-relaxed">{content}</p>
      <div className="border-t border-gray-200 px-2 py-1 flex justify-around">
        {['Like', 'Comment', 'Repost', 'Send'].map((action) => (
          <button
            key={action}
            type="button"
            className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 rounded"
          >
            {action}
          </button>
        ))}
      </div>
    </article>
  );
}

export default Feed;
