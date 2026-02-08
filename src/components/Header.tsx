export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-sm border-b border-gray-800">
      <nav className="container mx-auto px-6 py-4">
        <ul className="flex justify-center space-x-8">
          <li>
            <a href="#home" className="text-white hover:text-purple-400 transition-colors duration-300">
              首页
            </a>
          </li>
          <li>
            <a href="#about" className="text-white hover:text-purple-400 transition-colors duration-300">
              关于我
            </a>
          </li>
          <li>
            <a href="#projects" className="text-white hover:text-purple-400 transition-colors duration-300">
              项目
            </a>
          </li>
          <li>
            <a href="#contact" className="text-white hover:text-purple-400 transition-colors duration-300">
              联系
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
