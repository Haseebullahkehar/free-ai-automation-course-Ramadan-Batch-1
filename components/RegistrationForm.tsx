
import React, { useState } from 'react';
import { Send, AlertCircle } from 'lucide-react';
import { FormData } from '../types';

interface RegistrationFormProps {
  onSuccess: () => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSuccess }) => {
  // Maintaining the Google Apps Script Web App URL for Google Sheets integration
  const WEBHOOK_URL = "https://hassiig.app.n8n.cloud/webhook/ai";

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    experience: 'شروعاتي (Beginner)'
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Using URLSearchParams (form-encoded) as it's the most reliable simple request for Google Apps Script
    const formDataBody = new URLSearchParams();
    formDataBody.append("Name", formData.fullName);
    formDataBody.append("Email", formData.email);
    formDataBody.append("City", formData.city);
    formDataBody.append("Whats no", formData.phone);
    formDataBody.append("Experience", formData.experience);

    try {
      // mode: 'no-cors' allows the request to reach the endpoint even without cross-origin headers
      await fetch(WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        body: formDataBody,
      });

      // No-cors fetch doesn't allow reading response, but successfully reaching here implies data was sent
      onSuccess();

    } catch (err) {
      console.error(err);
      setError("رجسٽريشن محفوظ نه ٿي سگهي. مهرباني ڪري ٻيهر ڪوشش ڪريو.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm font-bold border border-red-100 animate-pulse">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">توهان جو پورو نالو (Name)</label>
          <input 
            required
            type="text" 
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            placeholder="مثال: احمد علي"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">اي ميل ايڊريس (Email)</label>
          <input 
            required
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-left"
            placeholder="example@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">واٽس ايپ نمبر (Whats no)</label>
          <input 
            required
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-left"
            placeholder="0300-0000000"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">شهر جو نالو (City)</label>
          <input 
            required
            type="text" 
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            placeholder="ڪراچي، حيدرآباد، لاڙڪاڻو..."
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">توهان جي مهارت جي سطح (Level)</label>
        <select 
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
        >
          <option>شروعاتي (Beginner)</option>
          <option>ٿورو علم رکندڙ (Intermediate)</option>
          <option>ماهر (Expert)</option>
        </select>
      </div>

      <button 
        disabled={loading}
        type="submit" 
        className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02]'}`}
      >
        {loading ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        ) : (
          <>
            <span>رجسٽريشن مڪمل ڪريو</span>
            <Send className="w-5 h-5" />
          </>
        )}
      </button>

      <p className="text-center text-xs text-slate-400 mt-4">توهان جي معلومات سڌو سنئون اسان جي سرڪاري گوگل شيٽس ۾ محفوظ ڪئي ويندي.</p>
    </form>
  );
};

export default RegistrationForm;
