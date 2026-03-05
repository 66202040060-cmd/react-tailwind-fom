import MemberCard from './MemberCard';

function App() {
  // ข้อ 2: เตรียมข้อมูลทีมในรูปแบบ Array ตามโจทย์
  const teamMembers = [
    { name: "Alice", role: "Frontend Developer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice" },
    { name: "Bob", role: "Backend Developer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob" },
    { name: "Charlie", role: "UI/UX Designer", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie" },
  ];

  return (
    <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <h1 style={{ marginBottom: '30px', color: '#1a1a1a' }}>CodeVerse Studio Team</h1>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '20px' }}>
        {/* ข้อ 4: ใช้ .map() แสดงผล MemberCard ทั้งหมด */}
        {teamMembers.map((member, index) => (
          <MemberCard 
            key={index} 
            name={member.name} 
            role={member.role} 
            avatar={member.avatar} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;