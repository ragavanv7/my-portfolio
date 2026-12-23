
import React, { useState } from 'react';
import '../assets/css/HireMe.css';

function HireMe() {
    const [formData, setFormData] = useState({
        company_name: '',
        designation: '',
        salary_ctc: '',
        contact_person: '',
        email: '',
        phone: '',
        message: ''
    });

    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus('');

        try {
            const response = await fetch(
                'https://my-portfolio-g2sv.onrender.com/api/hiring-requests',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Submission failed');
            }

            setStatus('Hiring enquiry submitted successfully!');

            setFormData({
                company_name: '',
                designation: '',
                salary_ctc: '',
                contact_person: '',
                email: '',
                phone: '',
                message: ''
            });

        } catch (error) {
            setStatus(error.message || 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="hire-container">
            <div className="hire-form-box">

                <h1>Hire Me</h1>
                <p>Share your hiring opportunity with me.</p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="company_name"
                        placeholder="Company Name"
                        value={formData.company_name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="designation"
                        placeholder="Role / Designation"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="salary_ctc"
                        placeholder="Salary / CTC (e.g. 5 LPA)"
                        value={formData.salary_ctc}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="contact_person"
                        placeholder="Contact Person Name"
                        value={formData.contact_person}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number (Optional)"
                        value={formData.phone}
                        onChange={handleChange}
                    />

                    <textarea
                        name="message"
                        placeholder="Additional Message (Optional)"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Enquiry'}
                    </button>

                    {status && (
                        <p className="hire-status">{status}</p>
                    )}

                </form>
            </div>
        </section>
    );
}

export default HireMe;
