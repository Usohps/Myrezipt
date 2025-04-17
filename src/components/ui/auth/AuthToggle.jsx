export default function AuthToggle({ text, linkText, onClick }) {
  return (
    <p className="text-center mt-4">
      {text}{" "}
      <button onClick={onClick} className="text-blue-600 font-medium">
        {linkText}
      </button>
    </p>
  );
}
