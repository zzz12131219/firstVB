export default function Footer() {
  return (
    <footer className="py-8 bg-[#0a0a0a] border-t border-gray-800">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} 个人作品集. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
