import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { isLoggedIn } from "../utils/auth";
// import { getSkills, getTotalSkills } from "../utils/skills";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("currentUser")) || {};
  const allSkills = JSON.parse(localStorage.getItem("skills")) || [];

  useEffect(() => {
  if (!user?.email) {
    window.location.href = "/login"; // or navigate("/login")
  }
  }, [user?.email]);

  const [skills, setSkills] = useState([]);
  const [favorites, setFavorites] = useState([]);
  // localStorage.setItem(`favorites_${user.email}`, JSON.stringify(favs));

  useEffect(() => {
  const storedSkills =
    JSON.parse(localStorage.getItem("skills")) || [];
  setSkills(storedSkills);

  // setSkills(getSkills());

  const favs =
    JSON.parse(localStorage.getItem(`favorites_${user.email}`)) || [];
  setFavorites(favs);
  }, [user.email]);

    useEffect(() => {
    const update = () => {
      const data = JSON.parse(localStorage.getItem("skills")) || [];
      setSkills(data);
    };

    update();

    window.addEventListener("skillsUpdated", update);

    return () => window.removeEventListener("skillsUpdated", update);
    }, []);

  // const totalSkills = getTotalSkills();
  // const totalSkills = skills.length;
  const totalSkills = skills.length;
  const totalFavorites = favorites.length;

  const totalMySkills = skills.filter(
  (s) => s.email === user?.email
  ).length;

  const mySkills = React.useMemo(() => 
  skills.filter((s) => s.email === user?.email),
  [skills, user?.email]);

  const totalOffers = mySkills.reduce(
  (acc, s) => acc + (s.offers?.length || 0),
  0
  );
  const totalRequests = mySkills.reduce(
    (acc, s) => acc + (s.requests?.length || 0),
    0
  );

  // const myCitySkills = React.useMemo(() => 
  //   skills.filter((s) => s.city === user?.city),
  // [skills, user]);

  const acceptRequest = (skillId, userEmail) => {
  const allSkills =JSON.parse(localStorage.getItem("skills")) || [];
  console.log(allSkills);

  const updated = allSkills.map((s) => {
    if (s.id === skillId) {
      return {
        ...s,
        requests: s.requests.map((r) =>
          r.userEmail === userEmail
            ? { ...r, status: "accepted" }
            : r
        )
      };
    }
    return s;
  });

  localStorage.setItem("skills", JSON.stringify(updated));
  setSkills(updated);
  };

 
  // const totalRequests = mySkills.reduce((acc, s) => acc + (s.requests?.length || 0),0);
  const acceptedCount = mySkills.reduce((acc, s) =>acc + (s.requests?.filter((r) => r.status === "accepted").length || 0),0);

  const pendingRequests = mySkills.flatMap((s) =>
  (s.requests || [])
    .filter((r) => r.status === "pending")
    .map((r) => ({
      ...r,
      skillTitle: s.title,
      skillId: s.id
    }))
  );

  const acceptedRequests = mySkills.flatMap((s) =>
    (s.requests || [])
      .filter((r) => r.status === "accepted")
      .map((r) => ({
        ...r,
        skillTitle: s.title
      }))
  );

  // Requests I made (as learner)
 const myRequests = allSkills
  .flatMap(skill =>
    (skill.requests || [])
      .filter(r => r.userEmail === user.email)
      .map(r => ({
        skillTitle: skill.title,
        status: r.status
      }))
  );

  const incomingRequests = allSkills
  .filter(skill => skill.email === user.email)
  .flatMap(skill =>
    (skill.requests || []).map(req => ({
      ...req,
      skillTitle: skill.title,
      skillId: skill.id
    }))
  );

  const handleRequest = (skillId, userEmail, status) => {
  const updated = skills.map((s) => {
    if (String(s.id) === String(skillId)) {
      return {
        ...s,
        requests: (s.requests || []).map((r) =>
          r.userEmail === userEmail
            ? { ...r, status }
            : r
        )
      };
    }
    return s;
  });

  localStorage.setItem("skills", JSON.stringify(updated));
  setSkills(updated); //triggers UI update
  };

    const myOffers = skills.flatMap((s) =>
    (s.requests || [])
      .filter((r) => r.userEmail === user?.email)
      .map((r) => ({
        skillTitle: s.title,
        status: r.status,
        owner: s.user
      }))
  );

  const StatCard = ({ title, value, color }) => (
  <div className={`p-4 rounded-xl text-center shadow ${color}`}>
    <h3 className="text-2xl font-bold">{value}</h3>
    <p>{title}</p>
  </div>
  );

  
  const recommended = skills.filter(s => s.city === user?.city && s.user !== user?.email);

  const allRequests = skills.flatMap(s => s.requests || []);
  const stats = allRequests.reduce(
  (acc, r) => {
    acc.total++;
    if (r.status === "pending") acc.pending++;
    else if (r.status === "accepted") acc.accepted++;
    else if (r.status === "rejected") acc.rejected++;
    return acc;
  },
  { total: 0, pending: 0, accepted: 0, rejected: 0 }
  );

  const totalIncoming = incomingRequests.length;
  const myRequestCount = myRequests.length;
  const requestStats = incomingRequests.reduce(
  (acc, r) => {
    acc.total++;
    if (r.status === "pending") acc.pending++;
    else if (r.status === "accepted") acc.accepted++;
    else if (r.status === "rejected") acc.rejected++;
    return acc;
  },
  { total: 0, pending: 0, accepted: 0, rejected: 0 }
  );

  return (
      <div className="p-5">

      {/* 👤 USER INFO */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-xl mb-5">
      <h2 className="text-2xl font-bold">
        Welcome back, {user?.name} 👋
      </h2>
      <p className="opacity-90">
        Share skills. Learn anything. Grow together.
      </p>
       <p className="opacity-60">Manage your skills and requests</p>
      </div>

      {/* 📊 STATS */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-green-400 to-green-600 text-white p-5 rounded-xl shadow text-center">
          <h3 className="text-2xl font-bold">
            {totalMySkills}
          </h3>
          <p>My Skills</p>
        </motion.div>

        <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 0.8 }} 
        className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white p-5 rounded-xl shadow text-center">
          <h3 className="text-2xl font-bold">
            {favorites.length}
          </h3>
          <p>Favorites 💖</p>
        </motion.div>
      </div>

  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
  <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 0.8 }}
  className="bg-gradient-to-r from-blue-400 to-blue-600 text-white p-5 rounded-xl shadow text-center">
    <h2 className="text-2xl font-bold">{skills.length}</h2>
    <p>All Skills</p>
  </motion.div>

  <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 0.8 }}
  className="bg-gradient-to-r from-teal-400 to-teal-600 text-white p-5 rounded-xl shadow text-center">
    <h2 className="text-2xl font-bold">{totalOffers}</h2>
    <p>Offers</p>
  </motion.div>

  <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 0.8 }}
  className="bg-gradient-to-r from-purple-400 to-purple-600 text-white p-5 rounded-xl shadow text-center">
    <h2 className="text-2xl font-bold">{myRequestCount}</h2>
    <p>Requests</p>
  </motion.div>
  </div>

<div className="grid md:grid-cols-3 gap-4 bg-olive-300 p-2">
  {skills.slice(0, 3).map((s) => (
    <div key={s.id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
      <h3 className="font-bold text-lg">{s.title}</h3>
      <p className="text-gray-500">{s.category} • {s.level}</p>
      <p className="text-sm text-blue-600 mt-2">
        ⭐ {s.ratings?.length ? "Rated" : "No ratings yet"}
      </p>
    </div>
  ))}
</div><br />


  <h3 className="text-xl font-bold mb-3">Incoming Requests</h3>
  {incomingRequests.length === 0 ? (
    <p>No requests yet</p>
  ) : (
    incomingRequests.map((r) => (
      <div key={r.skillId + r.userEmail} className="bg-white p-4 mb-3 rounded-xl shadow flex justify-between items-center">

        <div>
          <p className="font-bold">{r.userName}</p>
          <p className="text-gray-600">
            wants to learn <b>{r.skillTitle}</b>
          </p>

          <span className={`text-sm px-2 py-1 rounded mt-1 inline-block ${
            r.status === "pending"
              ? "bg-yellow-200"
              : r.status === "accepted"
              ? "bg-green-200"
              : "bg-red-200"
          }`}>
            {r.status}
          </span>
        </div>

        {r.status === "pending" && (
          <div className="flex gap-2">
            <button onClick={() => handleRequest(r.skillId, r.userEmail, "accepted")}
              className="bg-green-500 text-white px-3 py-1 rounded">
              Accept
            </button>

            <button onClick={() => handleRequest(r.skillId, r.userEmail, "rejected")}
              className="bg-red-500 text-white px-3 py-1 rounded">
              Reject
            </button>
          </div>
        )}
      </div>
    ))
  )}

  <h3 className="text-xl font-bold mt-5">📤 My Offers</h3>
  {myOffers.length === 0 ? (
    <p>No offers sent</p>
    ) : (
      myOffers.map((o, i) => (
        <div key={i} className="bg-white p-3 mb-2 rounded shadow">
          <p>
            You requested <b>{o.skillTitle}</b> from {o.owner}
          </p>

          <span className={`px-2 py-1 rounded text-sm ${
            o.status === "pending"
              ? "bg-yellow-300"
              : o.status === "accepted"
              ? "bg-green-300"
              : "bg-red-300"
          }`}>
            {o.status}
          </span>
        </div>
      ))
    )}


  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">

  <StatCard title="Total Requests" value={requestStats.total} color="bg-blue-400 text-white" />

  <StatCard title="Pending" value={requestStats.pending} color="bg-yellow-400 text-white" />

  <StatCard title="Accepted" value={requestStats.accepted} color="bg-green-400 text-white" />

  <StatCard title="Rejected" value={requestStats.rejected} color="bg-red-400 text-white" />

  </div>

    
<h3 className="font-bold text-lg mt-5">📥 Pending Requests</h3>
{pendingRequests.length === 0 ? (
  <p>No pending requests</p>
) : (
  pendingRequests.map((r, i) => (
    <div key={i} className="bg-white p-3 mb-2 rounded shadow">
      <p><strong>{r.userName}</strong> requested <b>{r.skillTitle}</b></p>

      <button onClick={() => handleRequest(r.skillId, r.userEmail, "accepted")}
      className="bg-green-500 text-white px-3 py-1 rounded mt-2">Accept</button>

      <button onClick={() => handleRequest(r.skillId, r.userEmail, "rejected")}
      className="bg-red-500 text-white px-3 py-1 rounded mt-2 ml-2">Reject</button>
    </div>
  ))
)}

<h3 className="font-bold text-lg mt-5">📊 Activity</h3>
{acceptedRequests.map((r, i) => (
  <p key={i} className="text-green-600">
    ✅ You accepted {r.userName} for {r.skillTitle}
  </p>
))}

{/* ⚡ ACTIONS */}
<div className="flex gap-4 mb-5">
  <Link to="/skills">
    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg font-bold">➕ Add Skill</button>
  </Link>

<Link to="/browse">
  <button className="bg-purple-500 text-white px-4 py-2 rounded-lg font-bold">🔍 Browse Skills</button>
</Link>
</div>


<div>
  {/* MY REQUESTS */}
  <h2>My Requests</h2>
  {myRequests.map((r, i) => (
    <div key={i}>
      {r.skillTitle} - {r.status}
    </div>
  ))}
</div>


</div>
)
}

export default Dashboard