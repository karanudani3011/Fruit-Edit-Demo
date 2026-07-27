export default function Footer() {
  return (
    <footer className="py-8 px-6 md:px-10 bg-forest text-beige/50 border-t border-beige/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
        <span className="display-text text-beige/80">The Fruit Edit</span>
        <span className="label-text text-[10px]">&copy; {new Date().getFullYear()} &middot; Rajkot, Gujarat</span>
      </div>
    </footer>
  )
}
