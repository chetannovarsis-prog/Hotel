import { useState } from 'react';
import axios from 'axios';
import { Send, CheckCircle } from 'lucide-react';

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    message: '',
    outdoorDisclaimerAccepted: false
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.outdoorDisclaimerAccepted) {
      alert("Please accept the outdoor venue disclaimer to proceed.");
      return;
    }

    setStatus({ loading: true, success: false, error: null });
    try {
      await axios.post('http://localhost:5000/api/enquiries', formData);
      setStatus({ loading: false, success: true, error: null });
      setFormData({
        name: '',
        phone: '',
        email: '',
        eventType: 'Wedding',
        message: '',
        outdoorDisclaimerAccepted: false
      });
    } catch (error) {
      setStatus({ loading: false, success: false, error: error.response?.data?.message || "Something went wrong" });
    }
  };

  if (status.success) {
    return (
      <div className="bg-white p-12 text-center shadow-lg border-t-8 border-primary animate-fadeIn">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="text-primary" size={40} />
        </div>
        <h3 className="text-3xl font-luxury mb-4 text-accent">Thank You!</h3>
        <p className="text-gray-600 mb-8">Your enquiry has been received. Our team will contact you shortly.</p>
        <button 
          onClick={() => setStatus({ loading: false, success: false, error: null })}
          className="btn-luxury px-10"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 shadow-2xl border-t-8 border-primary">
      <h3 className="text-3xl font-luxury mb-8 text-accent">Enquire Now</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Full Name</label>
          <input 
            type="text" name="name" required value={formData.name} onChange={handleChange}
            placeholder="John Doe"
            className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Phone Number</label>
          <input 
            type="tel" name="phone" required value={formData.phone} onChange={handleChange}
            placeholder="+91 98765 43210"
            className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Email (Optional)</label>
          <input 
            type="email" name="email" value={formData.email} onChange={handleChange}
            placeholder="john@example.com"
            className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Event Type</label>
          <select 
            name="eventType" value={formData.eventType} onChange={handleChange}
            className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all bg-transparent"
          >
            <option value="Grand Wedding">Grand Wedding</option>
            <option value="Meeting & Event">Meeting & Event</option>
            <option value="Grand Celebration">Grand Celebration</option>
            <option value="Premium Catering">Premium Catering</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="space-y-2 mb-8">
        <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Message</label>
        <textarea 
          name="message" required value={formData.message} onChange={handleChange}
          placeholder="Tell us about your requirements..."
          rows="4"
          className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all resize-none"
        ></textarea>
      </div>

      <div className="mb-10 flex items-start gap-3">
        <input 
          type="checkbox" name="outdoorDisclaimerAccepted" 
          checked={formData.outdoorDisclaimerAccepted} onChange={handleChange}
          id="disclaimer"
          className="mt-1 w-4 h-4 accent-primary"
        />
        <label htmlFor="disclaimer" className="text-sm text-gray-500 leading-relaxed cursor-pointer">
          I understand that some outdoor venues are independently managed by partners, and Hotel Green provides premium catering & coordination services for them.
        </label>
      </div>

      {status.error && <p className="text-red-500 text-sm mb-6">{status.error}</p>}

      <button 
        type="submit" 
        disabled={status.loading}
        className="w-full bg-accent text-white py-5 font-bold uppercase tracking-[0.3em] hover:bg-primary transition-all flex items-center justify-center gap-3 disabled:bg-gray-400"
      >
        {status.loading ? 'Sending...' : <>Send Enquiry <Send size={20} /></>}
      </button>
    </form>
  );
};

export default EnquiryForm;
