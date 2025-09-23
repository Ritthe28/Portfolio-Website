import React, { useState } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '6e277c9c-f45f-46d8-bc20-5bab1d177e7d',
          subject: 'New Submission from Web3Forms',
          botcheck: '',
          ...formState,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResult('✅ Message sent successfully!');
        setFormState({ name: '', email: '', phone: '', message: '' });
      } else {
        setResult('❌ Failed to send message. Please try again.');
      }
    } catch (error) {
      setResult('⚠️ Network error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex items-center min-h-screen bg-gray-50 dark:bg-gray-900"
      id="Contact"
    >
      <div className="container mx-auto">
        <div className="max-w-md mx-auto my-10 bg-white p-5 rounded-md shadow-sm">
          <div className="text-center">
            <h1 className="my-3 text-3xl font-semibold text-black">Contact Me</h1>
            <p className="text-gray-500">Fill up the form below to send me a message.</p>
          </div>

          <form onSubmit={handleSubmit} className="m-7">
            {/* Name */}
            <div className="mb-6">
              <label htmlFor="name" className="block mb-2 text-sm text-gray-600">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="John Doe"
                required
                value={formState.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-[3px] border-black rounded-md text-black bg-white"
              />
            </div>

            {/* Email */}
            <div className="mb-6">
              <label htmlFor="email" className="block mb-2 text-sm text-gray-600">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="you@company.com"
                required
                value={formState.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-[3px] border-black rounded-md text-black bg-white"
              />
            </div>

            {/* Phone */}
            <div className="mb-6">
              <label htmlFor="phone" className="block mb-2 text-sm text-gray-600">
                Phone Number (Optional)
              </label>
              <input
                type="text"
                name="phone"
                id="phone"
                placeholder="+91 (984) 1234-567"
                value={formState.phone}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-[3px] border-black rounded-md text-black bg-white"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label htmlFor="message" className="block mb-2 text-sm text-gray-600">
                Your Message
              </label>
              <textarea
                rows="5"
                name="message"
                id="message"
                placeholder="Your message..."
                required
                value={formState.message}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-[3px] border-black rounded-md text-black bg-white"
              ></textarea>
            </div>

            {/* Submit */}
            <div className="mb-6">
              <button
                type="submit"
                disabled={loading}
                className={`w-full px-3 py-4 text-white rounded-md focus:outline-none transition ${
                  loading ? 'bg-gray-400' : 'bg-indigo-500 hover:bg-indigo-600'
                }`}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </div>

            {result && (
              <p className="text-base text-center text-gray-600 font-medium">{result}</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
