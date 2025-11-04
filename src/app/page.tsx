export default function HomePage() {
  return (
    <section className="text-center space-y-6 dark:bg-gray-800">
      <h1 className="text-4xl font-bold">Hi, I'm Mas Dzuky 👋</h1>
      <p className="text-lg text-gray-600 max-w-xl mx-auto">
        A passionate web developer who loves building clean, responsive, and modern web apps using React, Node.js, and Golang.
      </p>
      <a
        href="/projects"
        className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        View My Projects
      </a>
    </section>
  );
}
