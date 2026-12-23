
import { useEffect, useState } from 'react';
import '../assets/css/AdminDashboard.css';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {

    const [contacts, setContacts] = useState([]);
    const [hiringRequests, setHiringRequests] = useState([]);

    const [hiringLoading, setHiringLoading] = useState(true);
    const [hiringError, setHiringError] = useState('');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    // ACTIVE SECTION
    const [activeSection, setActiveSection] = useState('contacts');

    // INLINE EDITING STATES
    const [editingId, setEditingId] = useState(null);

    const [editForm, setEditForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    // SEARCH AND DATE FILTER STATES
    const [searchTerm, setSearchTerm] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    // PAGINATION STATES
    const [currentPage, setCurrentPage] = useState(1);
    const messagesPerPage = 5;

    // ADMIN INFORMATION
    const adminInfo = JSON.parse(
        localStorage.getItem('adminInfo') || '{}'
    );

    // DELETE CONTACT MESSAGE
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this message?'
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem('adminToken');

            const response = await fetch(
                `https://my-portfolio-g2sv.onrender.com/api/contacts/${id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || 'Failed to delete message'
                );
            }

            setContacts((previousContacts) =>
                previousContacts.filter(
                    (contact) => contact.id !== id
                )
            );

            if (editingId === id) {
                handleCancel();
            }

            alert('Contact message deleted successfully!');

        } catch (error) {

            console.error('Delete error:', error);
            alert(error.message);

        }
    };

    // START EDITING
    const handleEdit = (contact) => {

        setEditingId(contact.id);

        setEditForm({
            name: contact.name,
            email: contact.email,
            subject: contact.subject,
            message: contact.message
        });
    };

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {

        const { name, value } = e.target;

        setEditForm((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // CANCEL EDITING
    const handleCancel = () => {

        setEditingId(null);

        setEditForm({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
    };

    // UPDATE CONTACT MESSAGE
    const updateContact = async (id, updatedData) => {

        try {

            const token = localStorage.getItem('adminToken');

            const response = await fetch(
                `https://my-portfolio-g2sv.onrender.com/api/contacts/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updatedData)
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || 'Failed to update contact'
                );
            }

            setContacts((previousContacts) =>
                previousContacts.map((contact) =>
                    contact.id === id
                        ? { ...contact, ...updatedData }
                        : contact
                )
            );

            setEditingId(null);

            alert('Contact message updated successfully!');

            return true;

        } catch (error) {

            console.error('Update error:', error);
            alert(error.message);

            return false;
        }
    };

    // SAVE EDITED CONTACT
    const handleSave = async (id) => {

        if (
            !editForm.name.trim() ||
            !editForm.email.trim() ||
            !editForm.subject.trim() ||
            !editForm.message.trim()
        ) {

            alert('Please fill in all fields.');
            return;
        }

        await updateContact(id, editForm);
    };

    // FETCH CONTACT MESSAGES
    useEffect(() => {

        const fetchContacts = async () => {

            try {

                const token = localStorage.getItem('adminToken');

                if (!token) {
                    window.location.href = '/admin';
                    return;
                }

                const response = await fetch(
                    'https://my-portfolio-g2sv.onrender.com/api/contacts',
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        }
                    }
                );

                const data = await response.json();

                if (response.status === 401) {

                    localStorage.removeItem('adminToken');
                    localStorage.removeItem('adminInfo');

                    window.location.href = '/admin';
                    return;
                }

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || 'Failed to fetch contacts'
                    );
                }

                setContacts(data.contacts);

            } catch (error) {

                console.error('Error fetching contacts:', error);
                setError('Unable to load contact messages.');

            } finally {

                setLoading(false);

            }
        };

        fetchContacts();

    }, []);

    // FETCH HIRING ENQUIRIES
    useEffect(() => {

        const fetchHiringRequests = async () => {

            try {

                const token = localStorage.getItem('adminToken');

                const response = await fetch(
                    'https://my-portfolio-g2sv.onrender.com/api/hiring-requests',
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || 'Failed to fetch hiring enquiries'
                    );
                }

                setHiringRequests(data.hiringRequests);

            } catch (error) {

                console.error('Hiring enquiries error:', error);
                setHiringError('Unable to load hiring enquiries.');

            } finally {

                setHiringLoading(false);

            }
        };

        fetchHiringRequests();

    }, []);

    // FILTER CONTACT MESSAGES
    const filteredContacts = contacts.filter((contact) => {

        const search = searchTerm.toLowerCase().trim();

        const matchesSearch =
            (contact.name || '').toLowerCase().includes(search) ||
            (contact.email || '').toLowerCase().includes(search) ||
            (contact.subject || '').toLowerCase().includes(search) ||
            (contact.message || '').toLowerCase().includes(search);

        const contactDate = new Date(contact.created_at);

        const year = contactDate.getFullYear();

        const month = String(
            contactDate.getMonth() + 1
        ).padStart(2, '0');

        const day = String(
            contactDate.getDate()
        ).padStart(2, '0');

        const formattedDate = `${year}-${month}-${day}`;

        const matchesStartDate =
            !startDate || formattedDate >= startDate;

        const matchesEndDate =
            !endDate || formattedDate <= endDate;

        return (
            matchesSearch &&
            matchesStartDate &&
            matchesEndDate
        );
    });

    // RESET PAGE WHEN SEARCH OR FILTER CHANGES
    useEffect(() => {

        setCurrentPage(1);

    }, [searchTerm, startDate, endDate]);

    // PAGINATION CALCULATIONS
    const totalPages = Math.ceil(
        filteredContacts.length / messagesPerPage
    );

    const indexOfLastMessage =
        currentPage * messagesPerPage;

    const indexOfFirstMessage =
        indexOfLastMessage - messagesPerPage;

    const currentMessages = filteredContacts.slice(
        indexOfFirstMessage,
        indexOfLastMessage
    );

    // CORRECT CURRENT PAGE AFTER DELETION
    useEffect(() => {

        if (totalPages === 0 && currentPage !== 1) {
            setCurrentPage(1);
        } else if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
        }

    }, [totalPages, currentPage]);

    // CLEAR FILTERS
    const handleClearFilters = () => {

        setSearchTerm('');
        setStartDate('');
        setEndDate('');
        setCurrentPage(1);

    };

    // EXPORT CONTACT MESSAGES TO CSV
    const handleExportCSV = () => {

        const headers = [
            'ID',
            'Name',
            'Email',
            'Subject',
            'Message',
            'Date'
        ];

        const rows = contacts.map((contact) => [
            contact.id,
            contact.name,
            contact.email,
            contact.subject,
            contact.message,
            new Date(contact.created_at).toLocaleDateString()
        ]);

        const csvContent = [
            headers,
            ...rows
        ].map((row) =>
            row.map((value) =>
                `"${String(value ?? '').replace(/"/g, '""')}"`
            ).join(',')
        ).join('\n');

        const blob = new Blob(
            ['\uFEFF' + csvContent],
            { type: 'text/csv;charset=utf-8;' }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = 'contact-messages.csv';

        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    // TODAY'S MESSAGES COUNT
    const todayMessages = contacts.filter((contact) => {

        const contactDate = new Date(contact.created_at);
        const today = new Date();

        return (
            contactDate.getDate() === today.getDate() &&
            contactDate.getMonth() === today.getMonth() &&
            contactDate.getFullYear() === today.getFullYear()
        );

    }).length;

    // THIS MONTH'S MESSAGES COUNT
    const monthlyMessages = contacts.filter((contact) => {

        const contactDate = new Date(contact.created_at);
        const today = new Date();

        return (
            contactDate.getMonth() === today.getMonth() &&
            contactDate.getFullYear() === today.getFullYear()
        );

    }).length;

    // ADMIN DASHBOARD UI
    return (

        <div className="dashboard-layout">

            {/* SIDEBAR */}
            <aside className="dashboard-sidebar">

                <h2 className="sidebar-logo">
                    My Portfolio
                </h2>

                <nav className="sidebar-nav">

                    <a
                        href="#dashboard"
                        className={activeSection === 'contacts' ? 'active' : ''}
                        onClick={(e) => {
                            e.preventDefault();
                            setActiveSection('contacts');
                        }}
                    >
                        <span>▦</span> Dashboard
                    </a>

                    {/* <a
                        href="#contacts"
                        className={activeSection === 'contacts' ? 'active' : ''}
                        onClick={(e) => {
                            e.preventDefault();
                            setActiveSection('contacts');
                        }}
                    >
                        <span>✉</span> Messages
                    </a> */}

                    <a
                        href="#hiring"
                        className={activeSection === 'hiring' ? 'active' : ''}
                        onClick={(e) => {
                            e.preventDefault();
                            setActiveSection('hiring');
                        }}
                    >
                        <span>💼</span> Hiring Enquiries
                    </a>

                </nav>

            </aside>

            {/* MAIN CONTENT */}
            <main className="dashboard-main" id="dashboard">

                {/* HEADER */}
                <header className="dashboard-header">

                    <div>

                        <h1>Dashboard</h1>

                        <p>
                            Welcome back, {adminInfo.name || 'Admin'}!
                        </p>

                    </div>

                    <div className="admin-profile">

                        <div className="admin-avatar">
                            {(adminInfo.name || 'A')
                                .charAt(0)
                                .toUpperCase()}
                        </div>

                        <span>
                            {adminInfo.name || 'Admin'}
                        </span>

                        <button
                            className="admin-logout-btn"
                            onClick={() => {
                                localStorage.removeItem('adminToken');
                                localStorage.removeItem('adminInfo');
                                navigate('/admin', { replace: true });
                            }}
                            title="Logout"
                            aria-label="Logout"
                        >
                            ⇥
                        </button>

                    </div>

                </header>

                {/* DASHBOARD STATISTICS */}
                <section className="dashboard-stats">

                    <div className="stat-card">
                        <div className="stat-icon">✉</div>
                        <div>
                            <p>Total Messages</p>
                            <h2>{contacts.length}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">📊</div>
                        <div>
                            <p>This Month</p>
                            <h2>{monthlyMessages}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">📅</div>
                        <div>
                            <p>Today's Messages</p>
                            <h2>{todayMessages}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">✓</div>
                        <div>
                            <p>Dashboard Status</p>
                            <h2>Active</h2>
                        </div>
                    </div>

                </section>

                {/* CONTACT MESSAGES SECTION */}
                {activeSection === 'contacts' && (

                    <section
                        className="messages-section"
                        id="contacts"
                    >

                        <div className="section-heading">

                            <div>
                                <h2>Contact Messages</h2>

                                <p>
                                    Messages received through your portfolio.
                                </p>
                            </div>

                            <span className="message-count">
                                {contacts.length} Messages
                            </span>

                        </div>

                        {/* SEARCH AND DATE FILTER */}
                        <div className="search-container">

                            <input
                                type="text"
                                placeholder="Search by name, email, subject or message..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                            />

                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) =>
                                    setStartDate(e.target.value)
                                }
                            />

                            <input
                                type="date"
                                value={endDate}
                                min={startDate || undefined}
                                onChange={(e) =>
                                    setEndDate(e.target.value)
                                }
                            />

                            <button
                                className="clear-filter-btn"
                                onClick={handleClearFilters}
                            >
                                Clear Filters
                            </button>

                            <button
                                className="export-btn"
                                onClick={handleExportCSV}
                            >
                                ↓ Export CSV
                            </button>

                        </div>

                        {/* CONTACT TABLE CONTENT */}
                        {loading ? (

                            <p className="status-message">
                                Loading messages...
                            </p>

                        ) : error ? (

                            <p className="status-message error">
                                {error}
                            </p>

                        ) : contacts.length === 0 ? (

                            <p className="status-message">
                                No contact messages found.
                            </p>

                        ) : filteredContacts.length === 0 ? (

                            <p className="status-message">
                                No matching contact messages found.
                            </p>

                        ) : (

                            <>

                                <div className="table-container">

                                    <table className="contacts-table">

                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Subject</th>
                                                <th>Message</th>
                                                <th>Date</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            {currentMessages.map((contact) => (

                                                <tr key={contact.id}>

                                                    <td>
                                                        #{contact.id}
                                                    </td>

                                                    <td>
                                                        {editingId === contact.id ? (
                                                            <input
                                                                type="text"
                                                                name="name"
                                                                value={editForm.name}
                                                                onChange={handleChange}
                                                            />
                                                        ) : (
                                                            contact.name
                                                        )}
                                                    </td>

                                                    <td>
                                                        {editingId === contact.id ? (
                                                            <input
                                                                type="email"
                                                                name="email"
                                                                value={editForm.email}
                                                                onChange={handleChange}
                                                            />
                                                        ) : (
                                                            contact.email
                                                        )}
                                                    </td>

                                                    <td>
                                                        {editingId === contact.id ? (
                                                            <input
                                                                type="text"
                                                                name="subject"
                                                                value={editForm.subject}
                                                                onChange={handleChange}
                                                            />
                                                        ) : (
                                                            contact.subject
                                                        )}
                                                    </td>

                                                    <td>
                                                        {editingId === contact.id ? (
                                                            <textarea
                                                                name="message"
                                                                value={editForm.message}
                                                                onChange={handleChange}
                                                                rows="3"
                                                            />
                                                        ) : (
                                                            contact.message
                                                        )}
                                                    </td>

                                                    <td>
                                                        {new Date(
                                                            contact.created_at
                                                        ).toLocaleDateString()}
                                                    </td>

                                                    <td>

                                                        {editingId === contact.id ? (

                                                            <>
                                                                <button
                                                                    className="edit-btn"
                                                                    onClick={() =>
                                                                        handleSave(contact.id)
                                                                    }
                                                                >
                                                                    Save
                                                                </button>

                                                                <button
                                                                    className="delete-btn"
                                                                    onClick={handleCancel}
                                                                >
                                                                    Cancel
                                                                </button>
                                                            </>

                                                        ) : (

                                                            <>
                                                                <button
                                                                    className="edit-btn"
                                                                    onClick={() =>
                                                                        handleEdit(contact)
                                                                    }
                                                                >
                                                                    Edit
                                                                </button>

                                                                <button
                                                                    className="delete-btn"
                                                                    onClick={() =>
                                                                        handleDelete(contact.id)
                                                                    }
                                                                >
                                                                    Delete
                                                                </button>
                                                            </>

                                                        )}

                                                    </td>

                                                </tr>

                                            ))}

                                        </tbody>

                                    </table>

                                </div>

                                {/* PAGINATION */}
                                <div className="pagination">

                                    <button
                                        className="page-btn"
                                        onClick={() =>
                                            setCurrentPage(currentPage - 1)
                                        }
                                        disabled={currentPage === 1}
                                    >
                                        Previous
                                    </button>

                                    {Array.from(
                                        { length: totalPages },
                                        (_, index) => index + 1
                                    ).map((page) => (

                                        <button
                                            key={page}
                                            className={
                                                currentPage === page
                                                    ? 'page-btn active-page'
                                                    : 'page-btn'
                                            }
                                            onClick={() =>
                                                setCurrentPage(page)
                                            }
                                        >
                                            {page}
                                        </button>

                                    ))}

                                    <button
                                        className="page-btn"
                                        onClick={() =>
                                            setCurrentPage(currentPage + 1)
                                        }
                                        disabled={currentPage >= totalPages}
                                    >
                                        Next
                                    </button>

                                </div>

                                <p className="pagination-info">

                                    Showing {indexOfFirstMessage + 1} to{' '}

                                    {Math.min(
                                        indexOfLastMessage,
                                        filteredContacts.length
                                    )}

                                    {' '}of {filteredContacts.length} messages

                                </p>

                            </>

                        )}

                    </section>

                )}

                {/* HIRING ENQUIRIES SECTION */}
                {activeSection === 'hiring' && (

                    <section
                        className="messages-section"
                        id="hiring"
                    >

                        <div className="section-heading">

                            <div>
                                <h2>Hiring Enquiries</h2>

                                <p>
                                    Job opportunities received through your portfolio.
                                </p>
                            </div>

                            <span className="message-count">
                                {hiringRequests.length} Enquiries
                            </span>

                        </div>

                        {hiringLoading ? (

                            <p className="status-message">
                                Loading hiring enquiries...
                            </p>

                        ) : hiringError ? (

                            <p className="status-message error">
                                {hiringError}
                            </p>

                        ) : hiringRequests.length === 0 ? (

                            <p className="status-message">
                                No hiring enquiries received yet.
                            </p>

                        ) : (

                            <div className="table-container">

                                <table className="contacts-table">

                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Company</th>
                                            <th>Designation</th>
                                            <th>Salary / CTC</th>
                                            <th>Contact Person</th>
                                            <th>Email</th>
                                            <th>Phone</th>
                                            <th>Message</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {hiringRequests.map((request) => (

                                            <tr key={request.id}>

                                                <td>#{request.id}</td>
                                                <td>{request.company_name}</td>
                                                <td>{request.designation}</td>
                                                <td>{request.salary_ctc}</td>
                                                <td>{request.contact_person}</td>
                                                <td>{request.email}</td>
                                                <td>{request.phone || 'N/A'}</td>
                                                <td>{request.message || 'N/A'}</td>

                                                <td>
                                                    {new Date(
                                                        request.created_at
                                                    ).toLocaleDateString()}
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </section>

                )}

            </main>

        </div>

    );
}

export default AdminDashboard;
