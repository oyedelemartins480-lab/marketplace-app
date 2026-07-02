export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-500 flex items-center justify-between">
        <span>&copy; {new Date().getFullYear()} Truvend. All rights reserved.</span>
        <span>Built with Next.js</span>
      </div>
    </footer>
  );
}