const newsItems = [
  { title: 'Tech hiring surges in 2026', time: '1h ago', readers: '1,234 readers' },
  { title: 'Remote work trends shift', time: '2h ago', readers: '892 readers' },
  { title: 'AI tools reshape developer jobs', time: '3h ago', readers: '2,105 readers' },
  { title: 'Startup funding rebounds', time: '4h ago', readers: '567 readers' },
  { title: 'Java skills remain top demand', time: '5h ago', readers: '743 readers' },
];

function RightSidebar() {
  return (
    <aside className="space-y-2">
      <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
        <h3 className="px-3 pt-3 pb-2 text-sm font-semibold text-gray-900">LinkedIn News</h3>
        <ul>
          {newsItems.map((item, i) => (
            <li key={item.title}>
              <button
                type="button"
                className="w-full text-left px-3 py-2 hover:bg-gray-50 transition-colors"
              >
                <div className="flex gap-2">
                  <span className="text-sm font-bold text-gray-400 mt-0.5">{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 leading-snug">{item.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.time} · {item.readers}
                    </p>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="w-full px-3 py-3 text-sm text-gray-600 hover:bg-gray-50 border-t border-gray-200 text-left"
        >
          Show more
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-300 p-3">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Today&apos;s puzzles</h3>
        <div className="flex gap-3">
          {['Zip', 'Mini Sudoku', 'Tango'].map((puzzle) => (
            <button
              key={puzzle}
              type="button"
              className="flex flex-col items-center gap-1 flex-1"
            >
              <div className="w-12 h-12 bg-[#eef3f8] rounded-lg flex items-center justify-center text-lg">
                🧩
              </div>
              <span className="text-xs text-gray-700 text-center leading-tight">{puzzle}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="text-[10px] text-gray-500 text-center px-2 leading-relaxed">
        Get the LinkedIn app · About · Accessibility · Help Center · Privacy & Terms · Ad
        Choices · Advertising · Business Services
      </p>
    </aside>
  );
}

export default RightSidebar;
