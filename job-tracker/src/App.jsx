
import "./App.css";
import Sidebar from "./components/Sidebar";
import StatsCard from "./components/StatsCard";
import { useState, useEffect } from "react";

const API_URL = "https://job-tracker-latest-0l9a.onrender.com/api/applications";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");

  const [applications, setApplications] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchApplications() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch applications");
        }

        const data = await response.json();
        setApplications(data);
      } catch (error) {
        console.log("Error fetching applications:", error);
        setError("Unable to load applications. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (item) => item.status === "Applied"
  ).length;

  const interviewCount = applications.filter(
    (item) => item.status === "Interview"
  ).length;

  const rejectedCount = applications.filter(
    (item) => item.status === "Rejected"
  ).length;

  const offerCount = applications.filter(
    (item) => item.status === "Offer"
  ).length;

  const interviewRate = totalApplications
    ? ((interviewCount / totalApplications) * 100).toFixed(1)
    : "0.0";

  const offerRate = totalApplications
    ? ((offerCount / totalApplications) * 100).toFixed(1)
    : "0.0";

  const stats = [
    { title: "Total Applications", value: totalApplications },
    { title: "Applied", value: appliedCount },
    { title: "Interviews", value: interviewCount },
    { title: "Rejected", value: rejectedCount },
    { title: "Offers", value: offerCount },
    { title: "Interview Rate", value: `${interviewRate}%` },
    { title: "Offer Rate", value: `${offerRate}%` }
  ];

  const filteredApplications = applications
    .map((item, index) => ({ ...item, originalIndex: index }))
    .filter((item) => {
      const matchesSearch = item.company
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesStatus =
        filterStatus === "All" || item.status === filterStatus;

      return matchesSearch && matchesStatus;
    });

  async function handleDelete(index) {
    const application = applications[index];

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${application.company}?`
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${application._id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete application");
      }

      setApplications((prev) =>
        prev.filter((item) => item._id !== application._id)
      );

      if (editIndex === index) {
        setEditIndex(null);
        setCompany("");
        setRole("");
        setStatus("");
        setShowForm(false);
      }

      alert("Application deleted successfully!");
    } catch (error) {
      console.log("Delete error:", error);
      alert("Unable to delete application!");
    }
  }

  function handleEdit(index) {
    const application = applications[index];

    setCompany(application.company);
    setRole(application.role);
    setStatus(application.status);

    setEditIndex(index);
    setShowForm(true);
  }

  async function handleSubmit() {
    if (!company.trim() || !role.trim() || !status) {
      alert("Please fill all the fields");
      return;
    }

    try {
      const isEditing = editIndex !== null;

      const url = isEditing
        ? `${API_URL}/${applications[editIndex]._id}`
        : API_URL;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          company,
          role,
          status
        })
      });

      if (!response.ok) {
        throw new Error("Failed to save application");
      }

      const savedApplication = await response.json();

      if (isEditing) {
        setApplications((prev) =>
          prev.map((item) =>
            item._id === savedApplication._id ? savedApplication : item
          )
        );
      } else {
        setApplications((prev) => [...prev, savedApplication]);
      }

      setCompany("");
      setRole("");
      setStatus("");
      setEditIndex(null);
      setShowForm(false);

      alert(
        isEditing
          ? "Application updated successfully!"
          : "Application added successfully!"
      );
    } catch (error) {
      console.log("Error:", error);
      alert("Something went wrong!");
    }
  }

  return (
    <div className="layout">
      <Sidebar />

      <main>
        <h1>Dashboard</h1>
        <p>Welcome to your Job Application Tracker.</p>

        <button
          className="add-button"
          onClick={() => {
            setCompany("");
            setRole("");
            setStatus("");
            setEditIndex(null);
            setShowForm(true);
          }}
        >
          + Add Application
        </button>

        {showForm && (
          <div className="application-form">
            <h2>
              {editIndex !== null ? "Edit Application" : "Add New Application"}
            </h2>

            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />

            <input
              type="text"
              placeholder="Job Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Select Status</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Rejected">Rejected</option>
              <option value="Offer">Offer</option>
            </select>

            <button className="add-button" onClick={handleSubmit}>
              {editIndex !== null ? "Update Application" : "Submit Application"}
            </button>
          </div>
        )}

        <div className="stats-container">
          {stats.map((item) => (
            <StatsCard
              key={item.title}
              title={item.title}
              value={item.value}
            />
          ))}
        </div>

        <div className="recent-applications">
          <h2>Recent Applications</h2>

          <input
            type="text"
            placeholder="Search company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Applications</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Offer">Offer</option>
          </select>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Date Applied</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="empty-message">
                      Loading applications...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="5" className="empty-message">
                      {error}
                    </td>
                  </tr>
                ) : filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-message">
                      No applications found.
                    </td>
                  </tr>
                ) : (
                  filteredApplications.map((item) => (
                    <tr key={item._id}>
                      <td>{item.company}</td>
                      <td>{item.role}</td>
                      <td>
                        <span className={`status-badge ${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        {item.dateApplied
                          ? new Date(item.dateApplied).toLocaleDateString(
                              "en-GB",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric"
                              }
                            )
                          : "—"}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-button"
                            onClick={() => handleEdit(item.originalIndex)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => handleDelete(item.originalIndex)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
