const Sidebar = ({ filters, selected, onChange }) => {
  return (
    <div className="bg-white/10 rounded-sm p-6 text-white">
      <h1 className="text-xl font-semibold mb-4">FILTERS</h1>
      {Object.entries(filters).map(([label, values]) => (
        <div key={label} className="mb-4">
          <label className="label text-lg mb-2">{label}</label>
          <select
            className="select select-bordered w-full bg-[#0f172a] text-white"
            value={selected[label]}
            onChange={(e) => onChange(label, e.target.value)}
          >
            <option value="All">All</option>
            {values.map((val, idx) => (
              <option key={idx} value={val} className="capitalize">
                {val}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
