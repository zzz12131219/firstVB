import { skills } from '../data/skills'

export default function About() {
  return (
    <section id="about" className="min-h-screen py-20 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          关于我
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0a0a0a] rounded-2xl p-8 md:p-12 border border-gray-800">
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              我是一名热爱技术的全栈开发工程师，专注于构建高性能、用户友好的 Web 应用程序。
              拥有多年的开发经验，熟练掌握现代前端技术栈，同时也具备后端开发能力。
              我相信持续学习和技术创新是推动个人成长的关键。
            </p>
            <h3 className="text-2xl font-bold text-white mb-6">技能栈</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="bg-[#0a0a0a] rounded-lg p-4 border border-gray-800 hover:border-purple-500 transition-colors duration-300"
                >
                  <p className="text-white font-semibold text-center">{skill.name}</p>
                  <p className="text-gray-400 text-sm text-center mt-1">{skill.level}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
