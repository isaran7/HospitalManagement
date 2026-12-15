
const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="stat-card">

      <div>
        <p>{title}</p>
        <h2>{value}</h2>
        <span>Hospital statistics</span>
      </div>

      <div
        className="stat-icon"
        style={{ backgroundColor: color }}
      >
        <Icon size={25} />
      </div>

    </div>
  );
};

export default StatCard;
