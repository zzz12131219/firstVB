export default function Contact() {
  return (
    <section id="contact" className="min-h-screen py-20 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          联系我
        </h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0a0a0a] rounded-2xl p-8 md:p-12 border border-gray-800">
            <p className="text-lg text-gray-300 mb-8 text-center">
              如果您有任何问题或合作意向，欢迎通过以下方式联系我：
            </p>
            <div className="space-y-6">
              <a
                href="mailto:your.email@example.com"
                className="flex items-center justify-center space-x-4 text-gray-300 hover:text-purple-400 transition-colors duration-300"
              >
                <span className="text-2xl">📧</span>
                <span className="text-lg">your.email@example.com</span>
              </a>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-4 text-gray-300 hover:text-purple-400 transition-colors duration-300"
              >
                <span className="text-2xl">🐙</span>
                <span className="text-lg">GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-4 text-gray-300 hover:text-purple-400 transition-colors duration-300"
              >
                <span className="text-2xl">💼</span>
                <span className="text-lg">LinkedIn</span>
              </a>
              <a
                href="https://twitter.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-4 text-gray-300 hover:text-purple-400 transition-colors duration-300"
              >
                <span className="text-2xl">🐦</span>
                <span className="text-lg">Twitter</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
