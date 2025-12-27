export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-gray-300 text-center py-6 mt-auto">
      <div className="container mx-auto">
        <p>&copy; {currentYear} React App. All rights reserved.</p>
      </div>
    </footer>
  );
}
