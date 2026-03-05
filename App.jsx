import MemberCard from './MemberCard';

function App() {
  const teamMembers = [
    { name: "Alice", role: "Frontend Developer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice" },
    { name: "Bob", role: "Backend Developer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob" },
    { name: "Charlie", role: "UI/UX Designer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie" },
  ];

  return (
    // ใช้ Tailwind Class เช่น bg-gray-100, min-h-screen
    <div className="bg-gray-100 min-h-screen p-10">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">CodeVerse Team (Tailwind)</h1>
      <div className="flex flex-wrap justify-center gap-6">
        {teamMembers.map((member, index) => (
          <MemberCard key={index} {...member} />
        ))}
      </div>
    </div>
  );
}
export default App;
