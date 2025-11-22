// booking.js
import React, { useEffect, useState } from "react";
import "./styles.css";
import Navbar from "./navbar";
import Footer from "./footer";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

function Booking() {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const preSelectedGround = queryParams.get("ground") || "";

    // Form state variables for ground selection and booking details
    const [grounds, setGrounds] = useState([]);
    const [selectedGround, setSelectedGround] = useState("");
    const [startTime, setStartTime] = useState("");
    const [hoursToPlay, setHoursToPlay] = useState("");
    const [endTime, setEndTime] = useState("");
    const [totalPrice, setTotalPrice] = useState(0);
    const [bookingDate, setBookingDate] = useState("");

    // Additional states for user details
    const [customerName, setCustomerName] = useState("");
    const [customerPhone, setCustomerPhone] = useState("");
    const [customerEmail, setCustomerEmail] = useState("");

    // Get maximum and minimum booking dates
    const today = new Date();
    const maxDate = new Date(today.getTime() + (14 * 24 * 60 * 60 * 1000));
    const maxDateString = maxDate.toISOString().split('T')[0];
    const minDateString = today.toISOString().split('T')[0];

    // Confirmed bookings state
    const [confirmedBookings, setConfirmedBookings] = useState([]);

    // Fetch confirmed bookings on mount
    useEffect(() => {
        fetch("http://localhost:5000/api/bookings")
        .then((res) => res.json())
        .then((all) => {
            const confirmed = all.filter((b) => b.status === "Confirmed");
            setConfirmedBookings(confirmed);
        })
        .catch((err) => console.error("Failed to load bookings", err));
    }, []);

    // Filter confirmed bookings by selected ground & date
    const visibleConfirmed = confirmedBookings.filter(
        (b) => b.groundName === selectedGround && b.date === bookingDate
    );
  
    // Load grounds from localStorage
    useEffect(() => {
      const storedGrounds = localStorage.getItem("groundsData");
      if (storedGrounds) {
        const parsed = JSON.parse(storedGrounds);
        const updated = parsed.map(g => ({
          ...g,
          price: g.hourlyRate || 0
        }));
        setGrounds(updated);
      }
    }, []);

    // Pre-select a ground if provided in the query parameters
    useEffect(() => {
        if (preSelectedGround) {
            const matchedGround = grounds.find(g => g.type === preSelectedGround);
            if (matchedGround) {
                setSelectedGround(matchedGround.name);
            }
        }
    }, [preSelectedGround, grounds]);

    // Calculate end time and total price when startTime, hoursToPlay, or selectedGround changes
    useEffect(() => {
        if (startTime && hoursToPlay) {
            // Calculate end time
            let [hours, minutes] = startTime.split(":").map(Number);
            hours += parseInt(hoursToPlay, 10);
            if (hours >= 24) {
                hours -= 24;
            }
            const formattedEndTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
            setEndTime(formattedEndTime);

            // Calculate total price based on the selected ground
            const selectedGroundObj = grounds.find(ground => ground.name === selectedGround);
            if (selectedGroundObj) {
                const price = selectedGroundObj.price * parseInt(hoursToPlay, 10);
                setTotalPrice(price);
            }
        } else {
            setEndTime("");
            setTotalPrice(0);
        }
    }, [startTime, hoursToPlay, selectedGround, grounds]);

    // For input label effects
    useEffect(() => {
        const inputs = document.querySelectorAll(".form-control");
        inputs.forEach(input => {
            const updateClass = () => {
                const field = input.closest(".form-group");
                if (input.value) {
                    field.classList.add("input-not-empty");
                } else {
                    field.classList.remove("input-not-empty");
                }
            };
            input.addEventListener("input", updateClass);
            updateClass();
        });
    }, []);

    // Handle ground selection with maintenance check
    const handleGroundClick = (groundName) => {
        const ground = grounds.find(g => g.name === groundName);
        if (ground && ground.status === "Maintenance") {
            alert(`${ground.name} is under maintenance and cannot be booked.`);
            return;
        }
        setSelectedGround(prev => (prev === groundName ? "" : groundName));
    };

    // Handle booking form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Build booking data object
        const bookingData = {
            name: customerName,
            phone: customerPhone,
            email: customerEmail,
            groundName: selectedGround,
            date: bookingDate,
            startTime: startTime,
            hours: parseInt(hoursToPlay, 10),
            endTime: endTime,
            status: "Pending", // Default status
            amount: totalPrice
        };

        try {
            const response = await fetch("http://localhost:5000/api/bookings", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            });

            if (response.ok) {
                alert("Booking received! Please wait for admin confirmation.");
                // Optionally, reset the form fields:
                setCustomerName("");
                setCustomerPhone("");
                setCustomerEmail("");
                setSelectedGround("");
                setBookingDate("");
                setStartTime("");
                setHoursToPlay("");
            } else {
                alert("Error booking ground.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error booking ground.");
        }
    };
    function isOverlapping(newStart, newEnd, existingStart, existingEnd) {
        const [nsH, nsM] = newStart.split(":").map(Number);
        const [neH, neM] = newEnd.split(":").map(Number);
        const [esH, esM] = existingStart.split(":").map(Number);
        const [eeH, eeM] = existingEnd.split(":").map(Number);
      
        const newStartMin = nsH * 60 + nsM;
        const newEndMin = neH * 60 + neM;
        const existStartMin = esH * 60 + esM;
        const existEndMin = eeH * 60 + eeM;
      
        return newStartMin < existEndMin && newEndMin > existStartMin;
    }
    const isConflict = visibleConfirmed.some(b =>
        isOverlapping(startTime, endTime, b.startTime, b.endTime)
    );
    useEffect(() => {
        if (isConflict) {
            alert("⚠️ Your selected time conflicts with an existing booking.");
        }
    }, [isConflict]);
    
    return (
        <div className="booking-page-container">
            <Navbar className="navbar-booking" />
            <div className="back-button">
                <Link to="/">
                    <button className="back-toHome">
                        <span className="circle" aria-hidden="true">
                            <span className="icon arrow"></span>
                        </span>
                        <span className="button-text">Back to Home</span>
                    </button>
                </Link>
            </div>
            <div className="booking-container">
                <div className="ground-selection">
                    {/* Optional clickable ground options */}
                    <div className="left-column">
                        <div className="king-above">
                            {grounds.slice(0, 1).map((ground) => (
                                <div
                                    key={ground.id}
                                    className={`ground-option king-above ${selectedGround === ground.name ? "selected" : ""} ${ground.status === "Maintenance" ? "under-maintenance" : ""}`}
                                    onClick={() => handleGroundClick(ground.name)}
                                    title={`${ground.type} - ₹${ground.price}/hr`}
                                >
                                    {ground.name}
                                </div>
                            ))}
                        </div>
                        <div className="king-below-row">
                            {grounds.slice(1, 3).map((ground) => (
                                <div
                                    key={ground.id}
                                    className={`ground-option king-below ${selectedGround === ground.name ? "selected" : ""} ${ground.status === "Maintenance" ? "under-maintenance" : ""}`}
                                    onClick={() => handleGroundClick(ground.name)}
                                    title={`${ground.type} - ₹${ground.price}/hr`}
                                >
                                    {ground.name}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="right-column">
                        <div className="dome-grounds">
                            {grounds.slice(3, 5).map((ground) => (
                                <div
                                    key={ground.id}
                                    className={`ground-option dome ${selectedGround === ground.name ? "selected" : ""} ${ground.status === "Maintenance" ? "under-maintenance" : ""}`}
                                    onClick={() => handleGroundClick(ground.name)}
                                    title={`${ground.type} - ₹${ground.price}/hr`}
                                >
                                    {ground.name}
                                </div>
                            ))}
                        </div>
                        <div className="pickleball-courts">
                            {grounds.slice(5, 8).map((ground) => (
                                <div
                                    key={ground.id}
                                    className={`ground-option pickleball ${selectedGround === ground.name ? "selected" : ""} ${ground.status === "Maintenance" ? "under-maintenance" : ""}`}
                                    onClick={() => handleGroundClick(ground.name)}
                                    title={`${ground.type} - ₹${ground.price}/hr`}
                                >
                                    {ground.name}
                                </div>
                            ))}
                        </div>
                        <div className="legend">
                            <div className="legend-item">
                                <span className="legend-circle available-circle"></span>
                                <span>Available</span>
                            </div>
                            <div className="legend-item">
                                <span className="legend-circle maintenance-circle"></span>
                                <span>Under Maintenance</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="booking" className="section">
                    <div className="section-center">
                        <div className="container">
                            <div className="row">
                                <div className="booking-form">
                                    <h1>Book Your Ground</h1>
                                    <form onSubmit={handleSubmit}>
                                        <div className="form-group">
                                            <input
                                                className="form-control"
                                                type="text"
                                                placeholder="Enter your Name"
                                                value={customerName}
                                                onChange={(e) => setCustomerName(e.target.value)}
                                                required
                                            />
                                            <span className="form-label">Name</span>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-3">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control"
                                                        type="text"
                                                        value={"+91"}
                                                        readOnly
                                                    />
                                                    <span className="form-label">IND</span>
                                                </div>
                                            </div>
                                            <div className="col-md-5">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control"
                                                        type="tel"
                                                        placeholder="Enter your Phone number"
                                                        value={customerPhone}
                                                        onChange={(e) => setCustomerPhone(e.target.value)}
                                                        required
                                                    />
                                                    <span className="form-label">Phone</span>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <input
                                                        className="form-control"
                                                        type="email"
                                                        placeholder="Enter your Email"
                                                        value={customerEmail}
                                                        onChange={(e) => setCustomerEmail(e.target.value)}
                                                        required
                                                    />
                                                    <span className="form-label">Email</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="form-group">
                                            <select
                                                className="form-control"
                                                value={selectedGround}
                                                onChange={(e) => {
                                                    const selectedName = e.target.value;
                                                    const ground = grounds.find(g => g.name === selectedName);
                                                    if (ground && ground.status === "Maintenance") {
                                                        alert(`${ground.name} is under maintenance and cannot be booked.`);
                                                        setSelectedGround("");
                                                    } else {
                                                        setSelectedGround(selectedName);
                                                    }
                                                }}
                                            >
                                                <option value="">Select a ground</option>
                                                {grounds.map((ground) => (
                                                    <option key={ground.id} value={ground.name}>
                                                        {ground.name} - ₹{ground.price}/hr {ground.status === "Maintenance" ? "(Under Maintenance)" : ""}
                                                    </option>
                                                ))}
                                            </select>
                                            <span className="select-arrow"></span>
                                            <span className="form-label">Ground Selection</span>
                                        </div>
                                        <div className="form-group">
                                            <input 
                                                className="form-control" 
                                                type="date" 
                                                min={minDateString}
                                                max={maxDateString}
                                                value={bookingDate}
                                                onChange={(e) => setBookingDate(e.target.value)}
                                                required 
                                            />
                                            <span className="form-label">Date</span>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <div className="form-group time-input">
                                                    <input 
                                                        className="form-control" 
                                                        type="time" 
                                                        min="06:00" 
                                                        max="03:00" 
                                                        value={startTime}
                                                        step="1800"  
                                                        onChange={(e) => setStartTime(e.target.value)} 
                                                        required 
                                                    />
                                                    <span className="form-label">Starting Time</span>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <input 
                                                        className="form-control" 
                                                        type="number" 
                                                        min="1" 
                                                        max="4" 
                                                        placeholder="Hours to Play" 
                                                        value={hoursToPlay} 
                                                        onChange={(e) => setHoursToPlay(e.target.value)} 
                                                        required 
                                                    />
                                                    <span className="form-label">Hours</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <input 
                                                        className="form-control" 
                                                        type="time" 
                                                        value={endTime} 
                                                        readOnly 
                                                    />
                                                    <span className="form-label">Ending Time</span>
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="form-group">
                                                    <input 
                                                        className="form-control" 
                                                        type="text" 
                                                        value={`₹${totalPrice}`} 
                                                        readOnly 
                                                    />
                                                    <span className="form-label">Total Pricing</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-btn">
                                            <button className="submit-btn" type="submit" disabled={isConflict}>
                                                <span className="span-btn-text">Book Now</span>
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {selectedGround && bookingDate && (
                
                <div className="confirmed-panel">
                    <h3>Existing Confirmed Slots</h3>
                    {visibleConfirmed.length > 0 ? (
                    <ul className="confirmed-list">
                        {visibleConfirmed.map((b) => (
                        <li key={b.id}>
                            {b.startTime} – {b.endTime} on {b.date}
                        </li>
                        ))}
                    </ul>
                    ) : (
                    <p>No confirmed bookings for this ground/date.</p>
                    )}
                </div>
            )}
            <Footer />
        </div>
    );
}

export default Booking;
