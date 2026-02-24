import React, { useState } from 'https://esm.sh/react@18.3.1';
import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client';

const features = [
  {
    title: 'Academics',
    text: 'High quality education from primary school to junior college with a strong focus on STEM, languages, and life skills.'
  },
  {
    title: 'Activities',
    text: 'Sports, arts, cultural events, NCC, and science clubs to help students grow beyond the classroom.'
  },
  {
    title: 'Admissions',
    text: 'Transparent admission process with support for parents and students in every academic year.'
  },
  {
    title: 'Community',
    text: 'Parent-teacher engagement, local outreach programs, and scholarship support for deserving students.'
  }
];

function App() {
  const [page, setPage] = useState('home');
  const [donation, setDonation] = useState({
    name: '',
    email: '',
    amount: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleDonate = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <header className="hero">
        <div>
          <h1>Sarvajanik Vidyalaya and Jr College Asoda</h1>
          <p>Asoda, Jalgaon - 425101</p>
          <p className="motto">"Learning Today, Leading Tomorrow"</p>
        </div>
        <nav>
          <button onClick={() => setPage('home')} className={page === 'home' ? 'active' : ''}>Home</button>
          <button onClick={() => setPage('about')} className={page === 'about' ? 'active' : ''}>About</button>
          <button onClick={() => setPage('academics')} className={page === 'academics' ? 'active' : ''}>Academics</button>
          <button onClick={() => setPage('donate')} className={page === 'donate' ? 'active' : ''}>Donate</button>
          <button onClick={() => setPage('contact')} className={page === 'contact' ? 'active' : ''}>Contact</button>
        </nav>
      </header>

      <main>
        {page === 'home' && (
          <section>
            <h2>Welcome</h2>
            <p>
              Welcome to Sarvajanik Vidyalaya and Jr College Asoda. We are dedicated to providing a safe,
              inclusive, and inspiring environment for students to achieve academic excellence and personal growth.
            </p>
            <div className="card-grid">
              {features.map((item) => (
                <article key={item.title} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'about' && (
          <section>
            <h2>About Us</h2>
            <p>
              Our school serves the Asoda region with a mission to build confident, responsible, and knowledgeable
              young citizens. We blend tradition with modern teaching practices to deliver balanced education.
            </p>
          </section>
        )}

        {page === 'academics' && (
          <section>
            <h2>Academics</h2>
            <ul>
              <li>Primary Section (Std 1 to 5)</li>
              <li>Secondary Section (Std 6 to 10)</li>
              <li>Junior College (Std 11 and 12)</li>
              <li>Dedicated faculty for science, commerce, and arts streams</li>
            </ul>
          </section>
        )}

        {page === 'donate' && (
          <section>
            <h2>Support Our Students - Donation Page</h2>
            <p>
              Your donation helps us provide books, digital classrooms, scholarships, and better facilities for all students.
            </p>
            <form onSubmit={handleDonate} className="donation-form">
              <label>
                Full Name
                <input
                  type="text"
                  required
                  value={donation.name}
                  onChange={(e) => setDonation({ ...donation, name: e.target.value })}
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  required
                  value={donation.email}
                  onChange={(e) => setDonation({ ...donation, email: e.target.value })}
                />
              </label>

              <label>
                Donation Amount (INR)
                <input
                  type="number"
                  min="100"
                  required
                  value={donation.amount}
                  onChange={(e) => setDonation({ ...donation, amount: e.target.value })}
                />
              </label>

              <label>
                Message (Optional)
                <textarea
                  rows="4"
                  value={donation.message}
                  onChange={(e) => setDonation({ ...donation, message: e.target.value })}
                />
              </label>

              <button type="submit">Submit Donation Intent</button>
            </form>
            {submitted && <p className="success">Thank you! We will contact you soon with payment details.</p>}
          </section>
        )}

        {page === 'contact' && (
          <section>
            <h2>Contact Us</h2>
            <p><strong>School:</strong> Sarvajanik Vidyalaya and Jr College Asoda</p>
            <p><strong>Address:</strong> Asoda, Jalgaon - 425101</p>
            <p><strong>Email:</strong> info@sarvajanikasoda.edu.in</p>
            <p><strong>Phone:</strong> +91-00000-00000</p>
          </section>
        )}
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Sarvajanik Vidyalaya and Jr College Asoda. All rights reserved.</p>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
