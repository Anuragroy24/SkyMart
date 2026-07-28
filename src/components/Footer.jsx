export default function Footer() {
  return (
    <footer className="border-t border-base-border py-8 text-center">
      <p className="text-accent font-bold text-lg mb-1">SkyMart</p>
      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} SkyMart · Built with React · Tailwind · TanStack Query
      </p>
    </footer>
  )
}
