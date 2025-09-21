export default function HomePage() {
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center text-center md:text-left">
      <div>
        <h1 className="text-4xl font-bold">
          Welcome to <span className="text-blue-500">Intazar Khan</span>’s Space
        </h1>
        <p className="mt-4 text-gray-700">
          Crafting modern digital solutions with clarity, precision, and innovation.
        </p>
      </div>
      <div className="flex justify-center">
        <img
          src="/khan.jpg" // ✅ apni image yahan rakhna public folder me
          alt="Exercising"
          className="rounded-lg shadow-lg w-80"
        />
      </div>
    </section>
  );
}
