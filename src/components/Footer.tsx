const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        {/* Help, policy, contact and social links to be added once approved content exists. */}
        <p>&copy; {currentYear} XHlopy</p>
      </div>
    </footer>
  )
}
