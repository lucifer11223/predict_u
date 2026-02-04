import { useState } from "react";

export default function AddStudent() {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    core: { gender: "M", religion: "H", hosteler: "N", lateral: "N", glasses: "N" },
    academics: { cgpa9plus: "N", backlog: "N" },
    appearance: { height: ">", beautiful: "N", baggy: "N" },
    social: { relationship: "N" },
    location: { city: "", nearMarket: "N" },
    misc: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (path, value) => {
    const keys = path.split('.');
    if (keys.length === 1) {
      setFormData(prev => ({ ...prev, [keys[0]]: value }));
    } else {
      setFormData(prev => ({
        ...prev,
        [keys[0]]: { ...prev[keys[0]], [keys[1]]: value }
      }));
    }
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const finalData = {
      ...formData,
      misc: formData.misc.split(',').map(item => item.trim()).filter(i => i !== "")
    };

    const res = await fetch("http://localhost:5000/api/admin/students", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("admin_token")}`
      },
      body: JSON.stringify(finalData)
    });

    const data = await res.json();
    if (!res.ok) return setMessage(data.error || "Failed to add student");

    setMessage("STUDENT_DATA_COMMITTED_TO_CORE ✅");
  }

  return (
    <div className="p-4 sm:p-8 text-gray-100 min-h-screen bg-black font-mono">
      <h1 className="text-3xl font-bold mb-8 text-cyan-400 tracking-tighter">
        <span className="text-gray-700 mr-2">/</span>ADD_STUDENT_PROFILES
      </h1>

      <form onSubmit={handleSubmit} className="max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-900/30 p-6 rounded-lg border border-cyan-900/20 shadow-2xl">
        
        {/* SECTION: PRIMARY_ID */}
        <section className="space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-cyan-600 font-black border-l-2 border-cyan-600 pl-2">Primary_Identity</h2>
          <div className="space-y-3">
            <input placeholder="REGISTRATION_ID" className="w-full p-3 bg-black border border-gray-800 rounded focus:border-cyan-500 text-cyan-400 transition-all outline-none" 
              value={formData.id} onChange={e => handleChange('id', e.target.value)} required />
            <input placeholder="FULL_NAME" className="w-full p-3 bg-black border border-gray-800 rounded focus:border-cyan-500 text-cyan-400 transition-all outline-none" 
              value={formData.name} onChange={e => handleChange('name', e.target.value)} required />
            
            <div className="flex gap-2">
              <select className="flex-1 p-3 bg-black border border-gray-800 rounded text-cyan-400 text-sm" value={formData.core.gender} onChange={e => handleChange('core.gender', e.target.value)}>
                <option value="M">MALE (M)</option>
                <option value="F">FEMALE (F)</option>
              </select>
              <select className="flex-1 p-3 bg-black border border-gray-800 rounded text-cyan-400 text-sm" value={formData.core.religion} onChange={e => handleChange('core.religion', e.target.value)}>
                <option value="H">HINDU (H)</option>
                <option value="M">MUSLIM (M)</option>
              </select>
            </div>
          </div>
        </section>

        {/* SECTION: PARAMETERS */}
        <section className="space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-cyan-600 font-black border-l-2 border-cyan-600 pl-2">Binary_Parameters</h2>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <label className="text-[10px] text-gray-500">HEIGHT_VAL
              <select className="w-full mt-1 p-2 bg-black border border-gray-800 rounded text-cyan-400 text-xs" value={formData.appearance.height} onChange={e => handleChange('appearance.height', e.target.value)}>
                <option value="T">TALL</option>
                <option value=">">ABOVE_AVG</option>
                <option value="<">BELOW_AVG</option>
                <option value="S">SHORT</option>
              </select>
            </label>
            <label className="text-[10px] text-gray-500">ORIGIN_CITY
              <input className="w-full mt-1 p-2 bg-black border border-gray-800 rounded text-cyan-400 text-xs" value={formData.location.city} onChange={e => handleChange('location.city', e.target.value)} />
            </label>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
            {[
              { label: "Hosteler", path: "core.hosteler" },
              { label: "Lateral", path: "core.lateral" },
              { label: "CGPA 9+", path: "academics.cgpa9plus" },
              { label: "Backlog", path: "academics.backlog" },
              { label: "Glasses", path: "core.glasses" },
              { label: "Baggy", path: "appearance.baggy" },
              { label: "Relationship", path: "social.relationship" },
              { label: "Market-Near", path: "location.nearMarket" },
              { label: "Attractive", path: "appearance.beautiful" }, // RESTORED
            ].map(item => (
              <label key={item.path} className="flex items-center space-x-2 p-2 bg-black/40 border border-gray-800 rounded-md cursor-pointer hover:bg-cyan-950/20 hover:border-cyan-800 transition-all">
                <input type="checkbox" 
                  checked={item.path.split('.').reduce((obj, key) => obj[key], formData) === "Y"} 
                  onChange={e => handleChange(item.path, e.target.checked ? "Y" : "N")}
                  className="w-3 h-3 accent-cyan-500" />
                <span className="text-[9px] uppercase font-bold text-gray-400">{item.label}</span>
              </label>
            ))}
          </div>
        </section>

        {/* SECTION: RAW_DATA */}
        <section className="md:col-span-2 space-y-2">
          <h2 className="text-xs uppercase tracking-widest text-cyan-600 font-black border-l-2 border-cyan-600 pl-2">Miscellaneous_Observations</h2>
          <textarea 
            placeholder="INPUT_ARRAY: observation_01, observation_02..." 
            className="w-full p-4 bg-black border border-gray-800 rounded h-24 outline-none focus:border-cyan-500 text-cyan-400 text-sm placeholder:text-gray-800"
            value={formData.misc}
            onChange={e => handleChange('misc', e.target.value)}
          />
        </section>

        <div className="md:col-span-2 flex flex-col md:flex-row items-center gap-6 pt-4">
          <button className="w-full md:w-auto bg-cyan-600 hover:bg-cyan-400 text-black font-black py-4 px-12 rounded transition-all shadow-[0_0_20px_rgba(6,182,212,0.2)] uppercase text-xs tracking-[0.2em] active:scale-95">
            Commit_to_Database
          </button>
          {message && <p className="text-[10px] tracking-widest text-green-500 animate-pulse">{"> "} {message}</p>}
        </div>
      </form>
    </div>
  );
}