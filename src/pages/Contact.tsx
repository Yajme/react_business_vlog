import { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"

const contactInfo = [
  {
    id: 1,
    icon: Mail,
    label: "Email",
    details: ["hello@businessblog.com", "support@businessblog.com"],
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    icon: Phone,
    label: "Phone",
    details: ["+1 (555) 123-4567", "Mon-Fri 9am-6pm EST"],
    color: "bg-green-100 text-green-600",
  },
  {
    id: 3,
    icon: MapPin,
    label: "Office",
    details: ["123 Business Ave", "New York, NY 10001"],
    color: "bg-purple-100 text-purple-600",
  },
]

const subjects = [
  "Select a topic...",
  "General Inquiry",
  "Collaboration",
  "Support",
  "Feedback",
]

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    console.log(formData)
  }

  return (
    <section>

      {/* Hero Banner */}
      <div className="bg-linear-to-r from-blue-600 to-indigo-700 py-16 flex flex-col items-center text-center gap-3">
        <Mail size={36} className="text-white/80" />
        <h2 className="text-white">Get in Touch</h2>
        <p className="text-white/70 max-w-md">
          Have a question or want to collaborate? We'd love to hear from you.
        </p>
      </div>

      {/* Content */}
      <div className=" py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

            {/* Contact Info Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-6">
              <h6 className="font-bold text-text">Contact Information</h6>
              <ul className="flex flex-col gap-5">
                {contactInfo.map(({ id, icon: Icon, label, details, color }) => (
                  <li key={id} className="flex items-start gap-3">
                    <div className={`p-2 rounded-full ${color} shrink-0`}>
                      <Icon size={16} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-text">{label}</span>
                      {details.map((detail) => (
                        <span key={detail} className="text-xs text-muted">
                          {detail}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Form Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 lg:col-span-2 flex flex-col gap-5">
              <h5 className="font-bold text-text">Send us a Message</h5>

              {/* Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-text">
                    Your Name <span className="text-rose">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-text">
                    Email Address <span className="text-rose">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400 transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-text">
                  Subject <span className="text-rose">*</span>
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400 transition-colors bg-white text-muted"
                >
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-text">
                  Message <span className="text-rose">*</span>
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us how we can help you..."
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400 transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                className="btn bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2 w-fit"
              >
                Send Message
                <Send size={15} />
              </button>

            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl overflow-hidden flex flex-col items-center justify-center gap-3">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1141.8745064668647!2d121.34847555462704!3d14.054919331061402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33bd5cd2d6006569%3A0x9075b8a72b9d5fb0!2sFrontline%20Business%20Solutions%2C%20Inc.!5e1!3m2!1sen!2sph!4v1775618393365!5m2!1sen!2sph"  loading="lazy" className="w-full h-125" ></iframe>
          </div>

        </div>
      </div>

    </section>
  )
}

export default Contact