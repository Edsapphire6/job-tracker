import React, { useState } from 'react';
import { Download, Plus, Trash2, Edit2, Save, X } from 'lucide-react';

const DataAnalystJobTracker = () => {
  const initialCompanies = [
    // STARTUPS (15)
    { id: 1, company: "CRED", type: "Startup", website: "cred.club", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-2 years", skills: "SQL, Python, Excel, Data Visualization", responsibilities: "Analyze user behavior, Create dashboards, Support product decisions", status: "Not Applied", notes: "Fintech - credit card management" },
    { id: 2, company: "Groww", type: "Startup", website: "groww.in", jobTitle: "Data Analyst", location: "Bengaluru", experience: "1-3 years", skills: "SQL, Python, Tableau, Statistics", responsibilities: "Investment data analysis, User metrics tracking, A/B testing", status: "Not Applied", notes: "Investment platform" },
    { id: 3, company: "Zerodha", type: "Startup", website: "zerodha.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Excel, Python, Power BI", responsibilities: "Trading data analysis, Market research, Report generation", status: "Not Applied", notes: "Stock broking platform" },
    { id: 4, company: "BharatPe", type: "Startup", website: "bharatpe.com", jobTitle: "Data Analyst", location: "Gurugram/Delhi", experience: "1-3 years", skills: "SQL, Python, Excel, Tableau", responsibilities: "Merchant analytics, Payment trends analysis, Dashboard creation", status: "Not Applied", notes: "Merchant payments & lending" },
    { id: 5, company: "Meesho", type: "Startup", website: "meesho.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-2 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "Social commerce analytics, Seller insights, Customer behavior", status: "Not Applied", notes: "Social commerce platform" },
    { id: 6, company: "Zepto", type: "Startup", website: "zeptonow.com", jobTitle: "Data Analyst", location: "Mumbai/Bengaluru", experience: "0-2 years", skills: "SQL, Excel, Python, BI Tools", responsibilities: "Quick commerce analytics, Inventory optimization, Delivery metrics", status: "Not Applied", notes: "10-min grocery delivery" },
    { id: 7, company: "Urban Company", type: "Startup", website: "urbancompany.com", jobTitle: "Data Analyst", location: "Gurugram", experience: "1-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Service partner analytics, Customer satisfaction, Operational metrics", status: "Not Applied", notes: "Home services platform" },
    { id: 8, company: "Lenskart", type: "Startup", website: "lenskart.com", jobTitle: "Data Analyst", location: "Faridabad/Bengaluru", experience: "0-2 years", skills: "SQL, Python, Power BI, Excel", responsibilities: "E-commerce analytics, Inventory management, Customer insights", status: "Not Applied", notes: "Eyewear e-commerce" },
    { id: 9, company: "PolicyBazaar", type: "Startup", website: "policybazaar.com", jobTitle: "Data Analyst", location: "Gurugram", experience: "1-3 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "Insurance data analysis, Lead conversion, Policy trends", status: "Not Applied", notes: "Insurance aggregator" },
    { id: 10, company: "Udaan", type: "Startup", website: "udaan.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "1-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "B2B analytics, Supply chain optimization, Merchant insights", status: "Not Applied", notes: "B2B e-commerce platform" },
    { id: 11, company: "Razorpay", type: "Startup", website: "razorpay.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, BI Tools, Excel", responsibilities: "Payment analytics, Transaction monitoring, Fraud detection support", status: "Not Applied", notes: "Payment gateway & fintech" },
    { id: 12, company: "Pine Labs", type: "Startup", website: "pinelabs.com", jobTitle: "Data Analyst", location: "Noida", experience: "1-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Merchant analytics, Payment trends, Product insights", status: "Not Applied", notes: "POS & payment solutions" },
    { id: 13, company: "Fractal Analytics", type: "Startup", website: "fractal.ai", jobTitle: "Data Analyst", location: "Mumbai/Bengaluru", experience: "0-2 years", skills: "SQL, Python, R, Machine Learning", responsibilities: "Client analytics projects, Model building, Data visualization", status: "Not Applied", notes: "AI & analytics company" },
    { id: 14, company: "LatentView Analytics", type: "Startup", website: "latentview.com", jobTitle: "Data Analyst", location: "Chennai/Bengaluru", experience: "0-2 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Data analytics consulting, Client reporting, Statistical analysis", status: "Not Applied", notes: "Analytics consulting" },
    { id: 15, company: "FirstCry", type: "Startup", website: "firstcry.com", jobTitle: "Data Analyst", location: "Pune", experience: "1-3 years", skills: "SQL, Python, Excel, Power BI", responsibilities: "E-commerce analytics, Inventory tracking, Customer behavior", status: "Not Applied", notes: "Baby & kids products" },

    // SERVICE COMPANIES (20)
    { id: 16, company: "Tata Consultancy Services (TCS)", type: "Service", website: "tcs.com", jobTitle: "Data Analyst", location: "Multiple Cities", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel, ETL", responsibilities: "Client data analytics, Report generation, Dashboard creation", status: "Not Applied", notes: "IT services giant" },
    { id: 17, company: "Infosys", type: "Service", website: "infosys.com", jobTitle: "Data Analyst", location: "Bengaluru/Pune/Hyderabad", experience: "0-3 years", skills: "SQL, Python, Power BI, Excel", responsibilities: "Data analysis for clients, Visualization, Data quality", status: "Not Applied", notes: "IT consulting & services" },
    { id: 18, company: "Wipro", type: "Service", website: "wipro.com", jobTitle: "Data Analyst", location: "Multiple Cities", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Business analytics, Client reporting, Data management", status: "Not Applied", notes: "IT services" },
    { id: 19, company: "Accenture", type: "Service", website: "accenture.com", jobTitle: "Data Analyst", location: "Bengaluru/Mumbai/Gurugram", experience: "0-3 years", skills: "SQL, Python, Analytics, BI Tools", responsibilities: "Consulting analytics, Client solutions, Data insights", status: "Not Applied", notes: "Strategy & consulting" },
    { id: 20, company: "Cognizant", type: "Service", website: "cognizant.com", jobTitle: "Data Analyst", location: "Chennai/Bengaluru/Pune", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Client analytics projects, Data processing, Reporting", status: "Not Applied", notes: "IT services" },
    { id: 21, company: "HCL Technologies", type: "Service", website: "hcltech.com", jobTitle: "Data Analyst", location: "Noida/Bengaluru/Chennai", experience: "0-3 years", skills: "SQL, Python, Power BI, Excel", responsibilities: "Data analytics support, Dashboard development, Client reporting", status: "Not Applied", notes: "Technology services" },
    { id: 22, company: "Capgemini", type: "Service", website: "capgemini.com", jobTitle: "Data Analyst", location: "Mumbai/Pune/Bengaluru", experience: "0-3 years", skills: "SQL, Python, Tableau, Analytics", responsibilities: "Consulting projects, Data insights, Visualization", status: "Not Applied", notes: "Consulting & technology" },
    { id: 23, company: "IBM India", type: "Service", website: "ibm.com", jobTitle: "Data Analyst", location: "Bengaluru/Delhi/Mumbai", experience: "1-3 years", skills: "SQL, Python, Analytics, Cloud tools", responsibilities: "Cloud analytics, AI projects support, Data management", status: "Not Applied", notes: "Cloud & AI services" },
    { id: 24, company: "Tech Mahindra", type: "Service", website: "techmahindra.com", jobTitle: "Data Analyst", location: "Pune/Hyderabad/Bengaluru", experience: "0-3 years", skills: "SQL, Python, Excel, BI Tools", responsibilities: "Telecom analytics, Client projects, Data processing", status: "Not Applied", notes: "IT services & solutions" },
    { id: 25, company: "Deloitte", type: "Service", website: "deloitte.com", jobTitle: "Data Analyst", location: "Mumbai/Bengaluru/Hyderabad", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel, Analytics", responsibilities: "Consulting analytics, Business intelligence, Client insights", status: "Not Applied", notes: "Professional services" },
    { id: 26, company: "EY (Ernst & Young)", type: "Service", website: "ey.com", jobTitle: "Data Analyst", location: "Mumbai/Bengaluru/Gurugram", experience: "0-3 years", skills: "SQL, Python, Power BI, Excel", responsibilities: "Financial analytics, Consulting projects, Data visualization", status: "Not Applied", notes: "Audit & consulting" },
    { id: 27, company: "KPMG", type: "Service", website: "kpmg.com", jobTitle: "Data Analyst", location: "Mumbai/Bengaluru", experience: "1-3 years", skills: "SQL, Python, Tableau, Analytics", responsibilities: "Business analytics, Client advisory, Report generation", status: "Not Applied", notes: "Audit & advisory" },
    { id: 28, company: "Genpact", type: "Service", website: "genpact.com", jobTitle: "Data Analyst", location: "Bengaluru/Gurugram/Hyderabad", experience: "0-3 years", skills: "SQL, Excel, Python, Analytics", responsibilities: "Process analytics, Business insights, Data management", status: "Not Applied", notes: "Business process services" },
    { id: 29, company: "EXL Service", type: "Service", website: "exlservice.com", jobTitle: "Data Analyst", location: "Gurugram/Noida/Bengaluru", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Operations analytics, Client reporting, Data insights", status: "Not Applied", notes: "Analytics & operations" },
    { id: 30, company: "LTI Mindtree", type: "Service", website: "ltimindtree.com", jobTitle: "Data Analyst", location: "Mumbai/Bengaluru/Chennai", experience: "0-3 years", skills: "SQL, Python, Power BI, Excel", responsibilities: "Client analytics, Digital transformation, Data processing", status: "Not Applied", notes: "IT services & consulting" },
    { id: 31, company: "NTT Data", type: "Service", website: "nttdata.com", jobTitle: "Data Analyst", location: "Bengaluru/Mumbai", experience: "0-3 years", skills: "SQL, Python, BI Tools, Excel", responsibilities: "Technology analytics, Client projects, Dashboard creation", status: "Not Applied", notes: "IT services" },
    { id: 32, company: "DXC Technology", type: "Service", website: "dxc.com", jobTitle: "Data Analyst", location: "Bengaluru/Noida", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Enterprise analytics, Data management, Client reporting", status: "Not Applied", notes: "IT services" },
    { id: 33, company: "Hexaware Technologies", type: "Service", website: "hexaware.com", jobTitle: "Data Analyst", location: "Mumbai/Chennai/Bengaluru", experience: "0-3 years", skills: "SQL, Python, Analytics, Excel", responsibilities: "Client analytics projects, Automation support, Data insights", status: "Not Applied", notes: "Digital & IT services" },
    { id: 34, company: "Mphasis", type: "Service", website: "mphasis.com", jobTitle: "Data Analyst", location: "Bengaluru/Pune", experience: "0-3 years", skills: "SQL, Python, Power BI, Excel", responsibilities: "Application analytics, Client projects, Data processing", status: "Not Applied", notes: "IT services" },
    { id: 35, company: "Persistent Systems", type: "Service", website: "persistent.com", jobTitle: "Data Analyst", location: "Pune/Bengaluru/Hyderabad", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Product analytics, Client solutions, Data visualization", status: "Not Applied", notes: "Software services" },

    // PRODUCT COMPANIES (25)
    { id: 36, company: "Amazon India", type: "Product", website: "amazon.in", jobTitle: "Data Analyst", location: "Bengaluru/Hyderabad", experience: "0-3 years", skills: "SQL, Python, Excel, Data Analysis", responsibilities: "E-commerce analytics, Customer insights, Operations optimization", status: "Not Applied", notes: "E-commerce giant" },
    { id: 37, company: "Flipkart", type: "Product", website: "flipkart.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Product analytics, User behavior, Supply chain insights", status: "Not Applied", notes: "E-commerce platform" },
    { id: 38, company: "Google India", type: "Product", website: "google.com", jobTitle: "Data Analyst", location: "Bengaluru/Hyderabad", experience: "1-4 years", skills: "SQL, Python, Statistics, Analytics", responsibilities: "Product analytics, User research, A/B testing", status: "Not Applied", notes: "Technology products" },
    { id: 39, company: "Microsoft India", type: "Product", website: "microsoft.com", jobTitle: "Data Analyst", location: "Bengaluru/Hyderabad/Noida", experience: "0-3 years", skills: "SQL, Python, Power BI, Excel", responsibilities: "Product analytics, Cloud data analysis, Business insights", status: "Not Applied", notes: "Software & cloud" },
    { id: 40, company: "Swiggy", type: "Product", website: "swiggy.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "Food delivery analytics, Restaurant insights, Customer behavior", status: "Not Applied", notes: "Food delivery" },
    { id: 41, company: "Zomato", type: "Product", website: "zomato.com", jobTitle: "Data Analyst", location: "Gurugram", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Restaurant analytics, Order trends, Customer satisfaction", status: "Not Applied", notes: "Food delivery & restaurant" },
    { id: 42, company: "Paytm", type: "Product", website: "paytm.com", jobTitle: "Data Analyst", location: "Noida", experience: "0-3 years", skills: "SQL, Python, Excel, BI Tools", responsibilities: "Payment analytics, Transaction monitoring, User insights", status: "Not Applied", notes: "Fintech & payments" },
    { id: 43, company: "PhonePe", type: "Product", website: "phonepe.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, Analytics, Excel", responsibilities: "UPI analytics, Transaction trends, Product insights", status: "Not Applied", notes: "Digital payments" },
    { id: 44, company: "Ola", type: "Product", website: "olacabs.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "Ride analytics, Driver insights, Demand forecasting", status: "Not Applied", notes: "Ride-hailing platform" },
    { id: 45, company: "Adobe India", type: "Product", website: "adobe.com", jobTitle: "Data Analyst", location: "Bengaluru/Noida", experience: "1-3 years", skills: "SQL, Python, Analytics, Tableau", responsibilities: "Product analytics, User engagement, Marketing analytics", status: "Not Applied", notes: "Creative software" },
    { id: 46, company: "SAP Labs India", type: "Product", website: "sap.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, SAP tools, Excel", responsibilities: "Enterprise analytics, Product insights, Data management", status: "Not Applied", notes: "Enterprise software" },
    { id: 47, company: "Oracle India", type: "Product", website: "oracle.com", jobTitle: "Data Analyst", location: "Bengaluru/Hyderabad", experience: "0-3 years", skills: "SQL, Python, Oracle tools, Analytics", responsibilities: "Database analytics, Product performance, Client insights", status: "Not Applied", notes: "Database software" },
    { id: 48, company: "Myntra", type: "Product", website: "myntra.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Fashion analytics, Inventory optimization, Customer trends", status: "Not Applied", notes: "Fashion e-commerce" },
    { id: 49, company: "Nykaa", type: "Product", website: "nykaa.com", jobTitle: "Data Analyst", location: "Mumbai", experience: "0-3 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "Beauty product analytics, Customer insights, Inventory tracking", status: "Not Applied", notes: "Beauty & fashion" },
    { id: 50, company: "BigBasket", type: "Product", website: "bigbasket.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, Excel, BI Tools", responsibilities: "Grocery analytics, Supply chain, Customer behavior", status: "Not Applied", notes: "Online grocery" },
    { id: 51, company: "Blinkit", type: "Product", website: "blinkit.com", jobTitle: "Data Analyst", location: "Gurugram", experience: "0-2 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "Quick commerce analytics, Delivery optimization, Demand forecasting", status: "Not Applied", notes: "Quick grocery delivery" },
    { id: 52, company: "Freshworks", type: "Product", website: "freshworks.com", jobTitle: "Data Analyst", location: "Chennai/Bengaluru", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "SaaS analytics, Product metrics, Customer insights", status: "Not Applied", notes: "SaaS products" },
    { id: 53, company: "Zoho", type: "Product", website: "zoho.com", jobTitle: "Data Analyst", location: "Chennai", experience: "0-3 years", skills: "SQL, Python, Analytics, Excel", responsibilities: "Product analytics, User behavior, Business intelligence", status: "Not Applied", notes: "SaaS suite" },
    { id: 54, company: "BYJU'S", type: "Product", website: "byjus.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "EdTech analytics, Student engagement, Learning insights", status: "Not Applied", notes: "EdTech platform" },
    { id: 55, company: "Unacademy", type: "Product", website: "unacademy.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-2 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Learning analytics, User engagement, Content performance", status: "Not Applied", notes: "EdTech platform" },
    { id: 56, company: "Snapdeal", type: "Product", website: "snapdeal.com", jobTitle: "Data Analyst", location: "Gurugram", experience: "0-3 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "E-commerce analytics, Seller insights, Customer trends", status: "Not Applied", notes: "E-commerce marketplace" },
    { id: 57, company: "JioMart", type: "Product", website: "jiomart.com", jobTitle: "Data Analyst", location: "Mumbai/Navi Mumbai", experience: "0-3 years", skills: "SQL, Python, Power BI, Excel", responsibilities: "Retail analytics, Supply chain, Customer insights", status: "Not Applied", notes: "Online retail - Reliance" },
    { id: 58, company: "MakeMyTrip", type: "Product", website: "makemytrip.com", jobTitle: "Data Analyst", location: "Gurugram", experience: "0-3 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "Travel analytics, Booking trends, Customer behavior", status: "Not Applied", notes: "Travel booking platform" },
    { id: 59, company: "BookMyShow", type: "Product", website: "bookmyshow.com", jobTitle: "Data Analyst", location: "Mumbai", experience: "0-3 years", skills: "SQL, Python, Tableau, Excel", responsibilities: "Entertainment analytics, Booking patterns, User insights", status: "Not Applied", notes: "Entertainment ticketing" },
    { id: 60, company: "Ather Energy", type: "Product", website: "atherenergy.com", jobTitle: "Data Analyst", location: "Bengaluru", experience: "0-3 years", skills: "SQL, Python, Excel, Analytics", responsibilities: "EV data analytics, Fleet insights, Performance tracking", status: "Not Applied", notes: "Electric vehicle manufacturer" },
  ];

  const [companies, setCompanies] = useState(initialCompanies);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCompany, setNewCompany] = useState({
    company: '', type: 'Startup', website: '', jobTitle: '', location: '', 
    experience: '', skills: '', responsibilities: '', status: 'Not Applied', notes: ''
  });

  const statusColors = {
    'Not Applied': 'bg-gray-100 text-gray-800',
    'Applied': 'bg-blue-100 text-blue-800',
    'Interview Scheduled': 'bg-yellow-100 text-yellow-800',
    'Rejected': 'bg-red-100 text-red-800',
    'Offer': 'bg-green-100 text-green-800'
  };

  const typeColors = {
    'Startup': 'bg-purple-100 text-purple-800',
    'Service': 'bg-blue-100 text-blue-800',
    'Product': 'bg-green-100 text-green-800'
  };

  const stats = {
    total: companies.length,
    startups: companies.filter(c => c.type === 'Startup').length,
    service: companies.filter(c => c.type === 'Service').length,
    product: companies.filter(c => c.type === 'Product').length,
    applied: companies.filter(c => c.status === 'Applied').length,
    interviews: companies.filter(c => c.status === 'Interview Scheduled').length
  };

  const downloadCSV = () => {
    const headers = ['Company Name', 'Company Type', 'Website', 'Job Title', 'Location', 'Experience Required', 
                     'Required Skills', 'Key Responsibilities', 'Application Status', 'Notes'];
    const csvData = companies.map(c => [
      c.company, c.type, c.website, c.jobTitle, c.location, c.experience,
      c.skills, c.responsibilities, c.status, c.notes
    ]);
    
    const csv = [headers, ...csvData].map(row => 
      row.map(cell => `"${cell}"`).join(',')
    ).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data_analyst_jobs_tracker.csv';
    a.click();
  };

  const handleEdit = (company) => {
    setEditingId(company.id);
    setEditForm(company);
  };

  const handleSave = () => {
    setCompanies(companies.map(c => c.id === editingId ? editForm : c));
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this entry?')) {
      setCompanies(companies.filter(c => c.id !== id));
    }
  };

  const handleAdd = () => {
    const newId = Math.max(...companies.map(c => c.id)) + 1;
    setCompanies([...companies, { ...newCompany, id: newId }]);
    setNewCompany({
      company: '', type: 'Startup', website: '', jobTitle: '', location: '', 
      experience: '', skills: '', responsibilities: '', status: 'Not Applied', notes: ''
    });
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Data Analyst Job Tracker</h1>
              <p className="text-gray-600 mt-1">Track your applications across 60+ companies</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                <Plus size={20} />
                Add Company
              </button>
              <button
                onClick={downloadCSV}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                <Download size={20} />
                Export CSV
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-6 gap-4 mt-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-600">Total Companies</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-900">{stats.startups}</div>
              <div className="text-sm text-purple-600">Startups</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-900">{stats.service}</div>
              <div className="text-sm text-blue-600">Service</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-900">{stats.product}</div>
              <div className="text-sm text-green-600">Product</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-900">{stats.applied}</div>
              <div className="text-sm text-yellow-600">Applied</div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-orange-900">{stats.interviews}</div>
              <div className="text-sm text-orange-600">Interviews</div>
            </div>
          </div>
        </div>

        {/* Add Form */}
        {showAddForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Add New Company</h2>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Company Name"
                className="border rounded px-3 py-2"
                value={newCompany.company}
                onChange={(e) => setNewCompany({...newCompany, company: e.target.value})}
              />
              <select
                className="border rounded px-3 py-2"
                value={newCompany.type}
                onChange={(e) => setNewCompany({...newCompany, type: e.target.value})}
              >
                <option>Startup</option>
                <option>Service</option>
                <option>Product</option>
              </select>
              <input
                type="text"
                placeholder="Website"
                className="border rounded px-3 py-2"
                value={newCompany.website}
                onChange={(e) => setNewCompany({...newCompany, website: e.target.value})}
              />
              <input
                type="text"
                placeholder="Job Title"
                className="border rounded px-3 py-2"
                value={newCompany.jobTitle}
                onChange={(e) => setNewCompany({...newCompany, jobTitle: e.target.value})}
              />
              <input
                type="text"
                placeholder="Location"
                className="border rounded px-3 py-2"
                value={newCompany.location}
                onChange={(e) => setNewCompany({...newCompany, location: e.target.value})}
              />
              <input
                type="text"
                placeholder="Experience (e.g., 0-3 years)"
                className="border rounded px-3 py-2"
                value={newCompany.experience}
                onChange={(e) => setNewCompany({...newCompany, experience: e.target.value})}
              />
              <input
                type="text"
                placeholder="Required Skills"
                className="border rounded px-3 py-2 col-span-2"
                value={newCompany.skills}
                onChange={(e) => setNewCompany({...newCompany, skills: e.target.value})}
              />
              <input
                type="text"
                placeholder="Key Responsibilities"
                className="border rounded px-3 py-2 col-span-2"
                value={newCompany.responsibilities}
                onChange={(e) => setNewCompany({...newCompany, responsibilities: e.target.value})}
              />
              <input
                type="text"
                placeholder="Notes"
                className="border rounded px-3 py-2 col-span-2"
                value={newCompany.notes}
                onChange={(e) => setNewCompany({...newCompany, notes: e.target.value})}
              />
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleAdd}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Add Company
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Company</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Job Title</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Location</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Experience</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Skills</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {companies.map((company) => (
                  <tr key={company.id} className="hover:bg-gray-50">
                    {editingId === company.id ? (
                      <>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            className="border rounded px-2 py-1 w-full text-sm"
                            value={editForm.company}
                            onChange={(e) => setEditForm({...editForm, company: e.target.value})}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <select
                            className="border rounded px-2 py-1 text-sm"
                            value={editForm.type}
                            onChange={(e) => setEditForm({...editForm, type: e.target.value})}
                          >
                            <option>Startup</option>
                            <option>Service</option>
                            <option>Product</option>
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            className="border rounded px-2 py-1 w-full text-sm"
                            value={editForm.jobTitle}
                            onChange={(e) => setEditForm({...editForm, jobTitle: e.target.value})}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            className="border rounded px-2 py-1 w-full text-sm"
                            value={editForm.location}
                            onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            className="border rounded px-2 py-1 w-full text-sm"
                            value={editForm.experience}
                            onChange={(e) => setEditForm({...editForm, experience: e.target.value})}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            className="border rounded px-2 py-1 w-full text-sm"
                            value={editForm.skills}
                            onChange={(e) => setEditForm({...editForm, skills: e.target.value})}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <select
                            className="border rounded px-2 py-1 text-sm"
                            value={editForm.status}
                            onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                          >
                            <option>Not Applied</option>
                            <option>Applied</option>
                            <option>Interview Scheduled</option>
                            <option>Rejected</option>
                            <option>Offer</option>
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <button
                              onClick={handleSave}
                              className="text-green-600 hover:text-green-800 p-1"
                            >
                              <Save size={16} />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="text-gray-600 hover:text-gray-800 p-1"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-900">{company.company}</div>
                          <div className="text-xs text-gray-500">{company.website}</div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${typeColors[company.type]}`}>
                            {company.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">{company.jobTitle}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{company.location}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{company.experience}</td>
                        <td className="px-4 py-3 text-xs text-gray-600 max-w-xs truncate">{company.skills}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[company.status]}`}>
                            {company.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <button
                              onClick={() => handleEdit(company)}
                              className="text-blue-600 hover:text-blue-800 p-1"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(company.id)}
                              className="text-red-600 hover:text-red-800 p-1"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Quick Tips:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Click the Edit icon to update any company details or application status</li>
            <li>• Use "Export CSV" to download this data for Excel or sharing with your mentor</li>
            <li>• Visit company career pages and LinkedIn to find actual job postings and update the "Job Link" column</li>
            <li>• Track: {stats.startups} Startups, {stats.service} Service Companies, {stats.product} Product Companies</li>
            <li>• Update your status regularly as you apply to keep your mentor informed of progress</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DataAnalystJobTracker;