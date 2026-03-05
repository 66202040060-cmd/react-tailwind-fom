const MemberCard = ({ name, role, avatar }) => {
  return (
    // ใช้ Tailwind Class แต่งเงา (shadow), ขอบมน (rounded), และเอฟเฟกต์ตอนเอาเม้าส์ชี้ (hover)
    <div className="max-w-sm bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300 border border-gray-200">
      <img className="w-24 h-24 rounded-full mx-auto border-4 border-blue-400" src={avatar} alt={name} />
      <div className="text-center mt-4">
        <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
        <p className="text-blue-500 font-medium">{role}</p>
        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
          View Profile
        </button>
      </div>
    </div>
  );
};
export default MemberCard;
