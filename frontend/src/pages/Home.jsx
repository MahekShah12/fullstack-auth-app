import './Home.css';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState, useRef } from 'react';
import api from '../services/api';
import '../App.css';

const Home = () => {
  const { logout, user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [donationAmount, setDonationAmount] = useState({});
  const donationSectionRef = useRef(null);

  const fetchDonations = async () => {
    try {
      const { data } = await api.get('/auth/donations', {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      const withProgress = data.map((item) => ({
        ...item,
        collectedAmount: item.collectedAmount || Math.floor(Math.random() * 3000),
        goalAmount: item.goalAmount || 10000,
      }));
      setDonations(withProgress);
    } catch (error) {
      console.log('Error fetching donations', error);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, [user]);

  const handleDonate = (index) => {
    const amount = parseInt(donationAmount[index]) || 0;
    if (amount <= 0) {
      alert('Please enter a valid amount!');
      return;
    }

    setDonations((prev) =>
      prev.map((cause, i) =>
        i === index
          ? {
              ...cause,
              collectedAmount: Math.min(cause.collectedAmount + amount, cause.goalAmount),
            }
          : cause
      )
    );
    alert(`Thank you for donating ₹${amount}!`);
    setDonationAmount({ ...donationAmount, [index]: '' });
  };

  const calculateProgress = (collected, goal) => (collected / goal) * 100;

  const handleScrollToDonations = async () => {
    if (donations.length === 0) {
      await fetchDonations();
    }
    if (donationSectionRef.current) {
      donationSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <nav>
        <h2>NGO Donation Portal</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#impact">Impact</a>
          <a href="#about">About</a>
          <a href="#help">Help</a>
          <a href="#contact">Contact</a>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <h1>Join Hands for a Better Tomorrow</h1>
          <p>Together, we can bring change through kindness, education, and empowerment.</p>
          <a href="#home" className="hero-btn" onClick={handleScrollToDonations}>
            Explore Causes
          </a>
        </div>
      </section>

      <section id="home" className="home-container" ref={donationSectionRef}>
        <h3>Causes You Can Support</h3>
        <div className="donation-list">
          {donations.map((d, i) => (
            <div key={i} className="donation-card">
              <h4>{d.title}</h4>
              <p>{d.description}</p>

              <div className="progress-section">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${calculateProgress(d.collectedAmount, d.goalAmount)}%` }}
                  ></div>
                </div>
                <p className="progress-text">
                  ₹{d.collectedAmount} / ₹{d.goalAmount}
                </p>
              </div>

              <div className="donation-input">
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={donationAmount[i] || ''}
                  onChange={(e) => setDonationAmount({ ...donationAmount, [i]: e.target.value })}
                />
                <button
                  className="donate-btn"
                  onClick={() => handleDonate(i)}
                  disabled={d.collectedAmount >= d.goalAmount}
                >
                  {d.collectedAmount >= d.goalAmount ? 'Goal Reached' : 'Donate'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="impact" className="impact-section">
        <h3>Our Impact in Numbers</h3>
        <div className="impact-stats">
          <div>
            <h2>1,200+</h2>
            <p>Meals Served</p>
          </div>
          <div>
            <h2>500+</h2>
            <p>Children Educated</p>
          </div>
          <div>
            <h2>80+</h2>
            <p>Communities Supported</p>
          </div>
        </div>
      </section>

      <section id="about" className="info-section">
        <h3>About Us</h3>
        <p>
          We are a non-profit organization committed to creating awareness and providing support
          for causes such as child education, women empowerment, and access to clean water.
        </p>
      </section>

      <section id="help" className="help-section">
  <h3>Need Help?</h3>
  <div className="help-cards">
    <div className="help-card">
      <i className="fa-solid fa-lock"></i>
      <h4>Secure Payment Assistance</h4>
      <p>Get help with online donations and ensure safe transactions every time.</p>
    </div>

    <div className="help-card">
      <i className="fa-solid fa-hand-holding-heart"></i>
      <h4>Donation Tracking</h4>
      <p>Track your contributions and view real-time impact updates easily.</p>
    </div>

    <div className="help-card">
      <i className="fa-solid fa-file-invoice-dollar"></i>
      <h4>Tax Receipts</h4>
      <p>Request and download receipts for tax deductions on your donations.</p>
    </div>
  </div>
</section>


      <section id="contact" className="info-section">
        <h3>Contact Us</h3>
        <p>Email: support@ngodonation.org</p>
        <p>Helpline: +91 98765 43210</p>
        <p>Address: 123 Green Street, Mumbai, India</p>
      </section>

      <button className="floating-donate" onClick={handleScrollToDonations}>
        Donate Now
      </button>

      <footer>
        <p>© 2025 NGO Donation Portal | Mahek Shah</p>
      </footer>
    </div>
  );
};

export default Home;
