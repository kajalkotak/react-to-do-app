//Header.jsx

function Header({ title }) {
  return (
    <header className="bg-blue-500 text-white text-center py-4 rounded">
      <h1 className="text-2xl font-bold">{title}</h1>
    </header>
  );
}

export default Header;
