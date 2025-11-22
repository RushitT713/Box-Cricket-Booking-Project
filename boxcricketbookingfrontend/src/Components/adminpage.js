// adminpage.js
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./dashboard.css";

const SECRET_PASSCODE = "isc"; // Your secret passcode

function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [bookings, setBookings] = useState([]);
  const [grounds, setGrounds] = useState([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    revenue: 0
  });

  // State for modal: controls visibility and holds new booking form data.
  const [showAddBookingModal, setShowAddBookingModal] = useState(false);
  const [newBooking, setNewBooking] = useState({
    id: null,
    name: "",
    phone: "",
    email: "",
    groundName: "",
    date: "",
    startTime: "",
    hours: 1,
    amount: 0
  });

  // Validation states for modal form:
  const [dateError, setDateError] = useState("");
  const [startTimeError, setStartTimeError] = useState("");

  // Set minimum and maximum allowed date (14 days window)
  const today = new Date();
  const minDateStr = today.toISOString().split("T")[0];
  const maxDateObj = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);
  const maxDateStr = maxDateObj.toISOString().split("T")[0];

  // On mount, check authentication and load grounds (from localStorage or sample data)
  useEffect(() => {
    const storedPass = localStorage.getItem("adminPass");
    if (storedPass === SECRET_PASSCODE) {
      setAuthenticated(true);
    }
    const storedGrounds = localStorage.getItem("groundsData");
    if (storedGrounds) {
      setGrounds(JSON.parse(storedGrounds));
    } else {
      loadSampleData();
    }
  }, []);

  // Fetch bookings data from the backend API on mount/update
  // useEffect(() => {
  //   fetch("http://localhost:5000/api/bookings")
  //     .then(response => response.json())
  //     .then(data => {
  //       setBookings(data);
  //       // Recalculate stats from fetched bookings
  //       const totalBookings = data.length;
  //       const pendingBookings = data.filter(booking => booking.status === "Pending").length;
  //       const confirmedBookings = data.filter(booking => booking.status === "Confirmed").length;
  //       const revenue = data.reduce((total, booking) => total + booking.amount, 0);
  //       setStats({
  //         totalBookings,
  //         pendingBookings,
  //         completedBookings: confirmedBookings,
  //         revenue
  //       });
  //     })
  //     .catch(err => console.error("Error fetching bookings:", err));
  // }, []);
  useEffect(() => {
    fetch("http://localhost:5000/api/bookings")
      .then(response => response.json())
      .then(data => {
        const withIds = data.map((b, i) => ({
          ...b,
          id: b.id != null ? b.id : i + 1
        }));
        setBookings(withIds);
      })
      .catch(err => console.error("Error fetching bookings:", err));
  }, []);

  useEffect(() => {
    const totalBookings   = bookings.length;
    const pendingBookings = bookings.filter(b => b.status === "Pending").length;
    const confirmedCount  = bookings.filter(b => b.status === "Confirmed").length;
    const revenue = bookings
      .filter(b => b.status === "Confirmed")
      .reduce((sum, b) => sum + b.amount, 0);
  
    setStats({
      totalBookings,
      pendingBookings,
      completedBookings: confirmedCount,
      revenue
    });
  }, [bookings]);
  
    // after your existing fetch-useEffect, add:
    useEffect(() => {
      const totalBookings   = bookings.length;
      const pendingBookings = bookings.filter(b => b.status === "Pending").length;
      const confirmedCount  = bookings.filter(b => b.status === "Confirmed").length;
      const revenue = bookings
        .filter(b => b.status === "Confirmed")
        .reduce((sum, b) => sum + b.amount, 0);
  
      setStats({
        totalBookings,
        pendingBookings,
        completedBookings: confirmedCount,
        revenue
      });
    }, [bookings]);
  

  // Fallback sample data for grounds
  const loadSampleData = () => {
    const sampleGrounds = [
      { id: 1, name: "King Sized Ground 1", type: "King-Sized", status: "Available", hourlyRate: 1200 },
      { id: 2, name: "King Sized Ground 2", type: "King-Sized", status: "Maintenance", hourlyRate: 1200 },
      { id: 3, name: "King Sized Ground 3", type: "King-Sized", status: "Available", hourlyRate: 1200 },
      { id: 4, name: "Dome Ground 1", type: "Dome", status: "Available", hourlyRate: 1500 },
      { id: 5, name: "Dome Ground 2", type: "Dome", status: "Available", hourlyRate: 1500 },
      { id: 6, name: "Pickleball Court 1", type: "Pickleball", status: "Available", hourlyRate: 400 },
      { id: 7, name: "Pickleball Court 2", type: "Pickleball", status: "Available", hourlyRate: 400 },
      { id: 8, name: "Pickleball Court 3", type: "Pickleball", status: "Maintenance", hourlyRate: 400 }
    ];
    
    const sampleBookings = [
      { id: 1, name: "Rahul Sharma", phone: "9876543210", groundName: "King Sized Ground 1", date: "2025-03-18", startTime: "16:00", hours: 2, endTime: "18:00", status: "Confirmed", amount: 2400 },
      { id: 2, name: "Priya Patel", phone: "8765432109", groundName: "Dome Ground 1", date: "2025-03-18", startTime: "18:30", hours: 1, endTime: "19:30", status: "Confirmed", amount: 1500 },
      { id: 3, name: "Amit Singh", phone: "7654321098", groundName: "Pickleball Court 1", date: "2025-03-19", startTime: "17:00", hours: 2, endTime: "19:00", status: "Pending", amount: 800 },
      { id: 4, name: "Deepak Kumar", phone: "6543210987", groundName: "King Sized Ground 2", date: "2025-03-20", startTime: "15:00", hours: 3, endTime: "18:00", status: "Confirmed", amount: 3600 },
      { id: 5, name: "Neha Gupta", phone: "5432109876", groundName: "Dome Ground 2", date: "2025-03-20", startTime: "19:00", hours: 2, endTime: "21:00", status: "Pending", amount: 3000 }
    ];
    setGrounds(sampleGrounds);
    localStorage.setItem("groundsData", JSON.stringify(sampleGrounds));

    // Set stats based on sample bookings (these are overridden when API fetch occurs)
    const totalBookings = sampleBookings.length;
    const pendingBookings = sampleBookings.filter(b => b.status === "Pending").length;
    const confirmedBookings = sampleBookings.filter(b => b.status === "Confirmed").length;
    const revenue = sampleBookings.reduce((total, b) => total + b.amount, 0);
    setStats({
      totalBookings,
      pendingBookings,
      completedBookings: confirmedBookings,
      revenue
    });
  };

  // Handle admin authentication
  const handlePasscodeSubmit = (e) => {
    e.preventDefault();
    const enteredPass = e.target.passcode.value;
    if (enteredPass === SECRET_PASSCODE) {
      localStorage.setItem("adminPass", enteredPass);
      setAuthenticated(true);
    } else {
      alert("Incorrect passcode! Try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminPass");
    setAuthenticated(false);
  };

  // Update booking status both on server and in state
  // Update booking status both on server and then re‑fetch all bookings
const handleStatusChange = async (bookingId, newStatus) => {
  try {
    // 1) Find the booking object to get its Mongo _id
    const bk = bookings.find(b => b.id === bookingId);
    if (!bk) throw new Error("Booking not found in state");

    // 2) Persist to server
    const patchRes = await fetch(`http://localhost:5000/api/bookings/${bk._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus })
    });
    const patchJson = await patchRes.json();
    if (!patchRes.ok) {
      throw new Error(patchJson.message || "Server refused status update");
    }

    // 3) On success, re‑fetch all bookings (so UI matches DB)
    const listRes = await fetch("http://localhost:5000/api/bookings");
    const listJson = await listRes.json();
    // re‑assign numeric IDs
    const withIds = listJson.map((b, i) => ({
      ...b,
      id: b.id != null ? b.id : i + 1
    }));
    setBookings(withIds);

  } catch (err) {
    console.error("Error in handleStatusChange:", err);
    alert(`Could not update booking status: ${err.message}`);
  }
};

  // Update ground status and save to localStorage
  const handleGroundStatusChange = (groundId, newStatus) => {
    const updatedGrounds = grounds.map(ground =>
      ground.id === groundId ? { ...ground, status: newStatus } : ground
    );
    setGrounds(updatedGrounds);
    localStorage.setItem("groundsData", JSON.stringify(updatedGrounds));
  };

  // Handle changes in the modal form for adding a new booking.
  // Automatically calculates the "amount" based on selected ground's hourlyRate and hours.
  const updateNewBookingField = (field, value) => {
    let updatedBooking = { ...newBooking, [field]: value };

    // If ground is selected and hours is provided, update amount automatically.
    if (field === "groundName" || field === "hours") {
      const groundObj = grounds.find(g => g.name === (field === "groundName" ? value : newBooking.groundName));
      const hours = field === "hours" ? parseInt(value, 10) : newBooking.hours;
      if (groundObj && hours) {
        updatedBooking.amount = groundObj.hourlyRate * hours;
      }
    }
    setNewBooking(updatedBooking);
  };

  // Submission handler for the "Add Booking" modal form.
  const handleAddBookingSubmit = async (e) => {
    e.preventDefault();
    if (dateError || startTimeError) {
      alert("Please fix the errors before submitting.");
      return;
    }
  
    if (!newBooking.id) {
      const maxId = bookings.length > 0
        ? Math.max(...bookings.map(b => b.id))
        : 0;
      newBooking.id = maxId + 1;
    }
  
    const [h, m] = newBooking.startTime.split(":").map(Number);
    const endH   = (h + newBooking.hours) % 24;
    const endTime = `${String(endH).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  
    const bookingData = {
      ...newBooking,
      status: "Pending",
      endTime
    };
  
    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData)
      });
      if (!response.ok) throw new Error();
  
      const resp = await fetch("http://localhost:5000/api/bookings");
      const data = await resp.json();
      const withIds = data.map((b, i) => ({
        ...b,
        id: b.id != null ? b.id : i + 1
      }));
      setBookings(withIds);
  
      alert("Booking added successfully!");
      setShowAddBookingModal(false);
      setNewBooking({
        id: null,
        name: "",
        phone: "",
        email: "",
        groundName: "",
        date: "",
        startTime: "",
        hours: 1,
        amount: 0
      });
    } catch (error) {
      console.error("Error adding booking:", error);
      alert("Error adding booking.");
    }
  };
  

  // Validate date input on change.
  const handleDateChange = (e) => {
    const val = e.target.value;
    updateNewBookingField("date", val);
    if (val < minDateStr || val > maxDateStr) {
      setDateError("Please select a date within 14 days from today.");
    } else {
      setDateError("");
    }
  };

  // Validate start time input (minutes must be 00 or 30).
  const handleStartTimeChange = (e) => {
    const val = e.target.value;
    updateNewBookingField("startTime", val);
    const parts = val.split(":");
    if (parts.length === 2 && !["00", "30"].includes(parts[1])) {
      setStartTimeError("Start time must be on the hour or half-hour (e.g., 10:00 or 10:30).");
    } else {
      setStartTimeError("");
    }
  };

  const [filterGround, setFilterGround] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const filteredBookings = bookings.filter(b => {
    const matchesGround = !filterGround || b.groundName === filterGround;
    const matchesStatus = !filterStatus || b.status === filterStatus;
    const matchesDate = !filterDate || b.date === filterDate;
    return matchesGround && matchesStatus && matchesDate;
  });

  

  if (!authenticated) {
    return (
      <div className="admin-auth-container">
        <div className="admin-auth">
          <div className="auth-logo">
            <img src="isclogo-bgremove.png" alt="logo" style={{ width: "30%" }} />
          </div>
          <h2 className="admin-title">Admin Access</h2>
          <form className="admin-form" onSubmit={handlePasscodeSubmit}>
            <div className="form-group">
              <input
                type="password"
                name="passcode"
                placeholder="Enter Passcode"
                className="admin-input"
                required
              />
            </div>
            <button type="submit" className="admin-button">Login to Dashboard</button>
            <Link to="/"><button type="button" className="backToHome-button">Back To Home</button></Link>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div className="admin-sidebar-header">
          <div className="admin-logo">
            <img src="isclogo-bgremove.png" alt="logo" />
          </div>
          <h2>Admin Panel</h2>
        </div>
        
        <nav className="admin-nav">
          <ul>
            <li className={activeTab === "dashboard" ? "active" : ""} onClick={() => setActiveTab("dashboard")}>
              <span className="icon">📊</span>
              <span>Dashboard</span>
            </li>
            <li className={activeTab === "bookings" ? "active" : ""} onClick={() => setActiveTab("bookings")}>
              <span className="icon">📅</span>
              <span>Bookings</span>
            </li>
            <li className={activeTab === "grounds" ? "active" : ""} onClick={() => setActiveTab("grounds")}>
              <span className="icon">🏏</span>
              <span>Grounds</span>
            </li>
          </ul>
        </nav>
        
        <div className="admin-sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <span className="icon">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="admin-main">
        {/* Header */}
        <div className="admin-header">
          <div className="header-actions">
            <div className="date-display">
              <span>Today: {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="header-user">
              <span className="user-avatar">👤</span>
              <span className="user-name">Admin</span>
            </div>
          </div>
        </div>
        
        {/* Content Area */}
        <div className="admin-content">
          {activeTab === "dashboard" && (
            <div className="dashboard-content">
              <h2 className="content-title">Dashboard Overview</h2>
              
              <div className="stat-cards">
                <div className="stat-card">
                  <div className="stat-icon bookings-icon">📚</div>
                  <div className="stat-info">
                    <h3>Total Bookings</h3>
                    <p className="stat-value">{stats.totalBookings}</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon pending-icon">⏳</div>
                  <div className="stat-info">
                    <h3>Pending Bookings</h3>
                    <p className="stat-value">{stats.pendingBookings}</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon completed-icon">✅</div>
                  <div className="stat-info">
                    <h3>Confirmed Bookings</h3>
                    <p className="stat-value">{stats.completedBookings}</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon revenue-icon">💰</div>
                  <div className="stat-info">
                    <h3>Total Revenue</h3>
                    <p className="stat-value">₹{stats.revenue}</p>
                  </div>
                </div>
              </div>
              
              <div className="dashboard-sections">
                <div className="recent-bookings">
                  <div className="section-header">
                    <h3>Recent Bookings</h3>
                    <button className="view-all-btn" onClick={() => setActiveTab("bookings")}>View All</button>
                  </div>
                  <div className="booking-list">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Customer</th>
                          <th>Ground</th>
                          <th>Date</th>
                          <th>Time</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.slice(0, 3).map(booking => (
                          <tr key={booking.id}>
                            <td>#{booking.id}</td>
                            <td>{booking.name}</td>
                            <td>{booking.groundName}</td>
                            <td>{booking.date}</td>
                            <td>{booking.startTime} - {booking.endTime}</td>
                            <td>
                              <span className={`status-badge ${booking.status.toLowerCase()}`}>
                                {booking.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                
                <div className="ground-status">
                  <div className="section-header">
                    <h3>Ground Status</h3>
                    <button className="view-all-btn" onClick={() => setActiveTab("grounds")}>View All</button>
                  </div>
                  <div className="ground-display">
                    {grounds.slice(0, 4).map(ground => (
                      <div key={ground.id} className="ground-card">
                        <h4>{ground.name}</h4>
                        <p>Type: {ground.type}</p>
                        <span className={`status-badge ${ground.status.toLowerCase()}`}>
                          {ground.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === "bookings" && (
            <div className="bookings-content">
              <div className="content-header">
                <h2 className="content-title">Manage Bookings</h2>
                <button className="add-new-btn" onClick={() => setShowAddBookingModal(true)}>+ Add New Booking</button>
              </div>
              
              <div className="filter-row">
  <div className="filter-group">
    <select value={filterGround} onChange={(e) => setFilterGround(e.target.value)}>
      <option value="">All Grounds</option>
      {grounds.map((g) => (
        <option key={g.id} value={g.name}>{g.name}</option>
      ))}
    </select>
  </div>
  <div className="filter-group">
    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
      <option value="">All Status</option>
      <option value="Pending">Pending</option>
      <option value="Confirmed">Confirmed</option>
      <option value="Canceled">Canceled</option>
    </select>
  </div>
  <div className="filter-group">
    <input
      type="date"
      value={filterDate}
      onChange={(e) => setFilterDate(e.target.value)}
    />
  </div>
  <button className="filter-btn" onClick={() => {
    setFilterGround(""); setFilterStatus(""); setFilterDate("");
  }}>
    Clear Filters
  </button>
</div>

              
              <div className="bookings-list">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Customer</th>
                      <th>Contact</th>
                      <th>Ground</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Duration</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map(booking => (
                      <tr key={booking.id}>
                        <td>#{booking.id}</td>
                        <td>{booking.name}</td>
                        <td>{booking.phone}</td>
                        <td>{booking.groundName}</td>
                        <td>{booking.date}</td>
                        <td>{booking.startTime} - {booking.endTime}</td>
                        <td>{booking.hours} hr</td>
                        <td>₹{booking.amount}</td>
                        <td>
                          <span className={`status-badge ${booking.status.toLowerCase()}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="actions-cell">
                          <div className="action-buttons">
                            {booking.status === "Pending" ? (
                              // First-off: two active buttons
                              <>
                                <button
                                  className="action-btn confirm-btn"
                                  title="Confirm"
                                  onClick={() => handleStatusChange(booking.id, "Confirmed")}
                                >
                                  ✅ Confirm
                                </button>
                                <button
                                  className="action-btn cancel-btn"
                                  title="Cancel"
                                  onClick={() => handleStatusChange(booking.id, "Canceled")}
                                >
                                  ❌ Cancel
                                </button>
                              </>
                            ) : (
                              // After that: toggle switch between Confirmed and Canceled
                              <label className="toggle-switch">
                                <input
                                  type="checkbox"
                                  checked={booking.status === "Confirmed"}
                                  onChange={() =>
                                    handleStatusChange(
                                      booking.id,
                                      booking.status === "Confirmed" ? "Canceled" : "Confirmed"
                                    )
                                  }
                                />
                                <span className="slider"></span>
                                <span className="toggle-label">
                                  {booking.status === "Confirmed" ? "Confirmed" : "Canceled"}
                                </span>
                              </label>
                            )}
                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {activeTab === "grounds" && (
            <div className="grounds-content">
              <div className="content-header">
                <h2 className="content-title">Manage Grounds</h2>
              </div>

              <div className="grounds-grid">
                {grounds.map(ground => (
                  <div key={ground.id} className="ground-detail-card">
                    <div className="ground-header">
                      <h3>{ground.name}</h3>
                      <span className={`status-badge ${ground.status.toLowerCase()}`}>
                        {ground.status}
                      </span>
                    </div>
                    <div className="ground-info">
                      <p><strong>Type:</strong> {ground.type}</p>
                      <p><strong>Hourly Rate:</strong> ₹{ground.hourlyRate}</p>
                    </div>
                    <div className="ground-actions">
                      {ground.status === "Available" ? (
                        <button
                          className="action-btn maintenance-btn"
                          onClick={() => handleGroundStatusChange(ground.id, "Maintenance")}
                        >
                          Mark as Maintenance
                        </button>
                      ) : (
                        <button
                          className="action-btn available-btn"
                          onClick={() => handleGroundStatusChange(ground.id, "Available")}
                        >
                          Mark as Available
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Adding New Booking */}
      {showAddBookingModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Add New Booking</h2>
            <form onSubmit={handleAddBookingSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  placeholder=" "
                  value={newBooking.name}
                  onChange={(e) => updateNewBookingField("name", e.target.value)}
                  required
                />
                <label>Name</label>
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder=" "
                      value={newBooking.phone}
                      onChange={(e) => updateNewBookingField("phone", e.target.value)}
                      required
                    />
                    <label>Phone</label>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="email"
                      placeholder=" "
                      value={newBooking.email}
                      onChange={(e) => updateNewBookingField("email", e.target.value)}
                      required
                    />
                    <label>Email</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <select
                  value={newBooking.groundName}
                  onChange={(e) => {
                    const ground = grounds.find(g => g.name === e.target.value);
                    if (ground && ground.status === "Maintenance") {
                      alert(`${ground.name} is under maintenance and cannot be booked.`);
                      return;
                    }
                    updateNewBookingField("groundName", e.target.value);
                  }}
                  required
                >
                  <option value="">Select Ground</option>
                  {grounds.map((g) => (
                    <option
                      key={g.id}
                      value={g.name}
                      disabled={g.status === "Maintenance"}
                    >
                      {g.name} - ₹{g.hourlyRate}/hr {g.status === "Maintenance" ? "(Under Maintenance)" : ""}
                    </option>
                  ))}
                </select>


                <label>Ground</label>
              </div>
              <div className="form-group">
                <input
                  type="date"
                  placeholder=" "
                  min={minDateStr}
                  max={maxDateStr}
                  value={newBooking.date}
                  onChange={handleDateChange}
                  required
                />
                <label>Date</label>
                {dateError && <span className="error-message">{dateError}</span>}
              </div>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="time"
                      placeholder=" "
                      value={newBooking.startTime}
                      onChange={handleStartTimeChange}
                      required
                    />
                    <label>Start Time</label>
                    {startTimeError && <span className="error-message">{startTimeError}</span>}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <input
                      type="number"
                      placeholder=" "
                      min="1"
                      value={newBooking.hours}
                      onChange={(e) => updateNewBookingField("hours", parseInt(e.target.value, 10))}
                      required
                    />
                    <label>Hours</label>
                  </div>
                </div>
              </div>
              <div className="form-group">
                <input
                  type="number"
                  placeholder=" "
                  value={newBooking.amount}
                  readOnly
                  required
                />
                <label>Amount</label>
              </div>
              <div className="modal-actions">
                <button type="submit" disabled={dateError || startTimeError}>Submit</button>
              </div>
              <div className="modal-actions">
              <button type="button" className="back-button" onClick={() => setShowAddBookingModal(false)}>Back</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPage;
