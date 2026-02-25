import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { HiPaperAirplane } from 'react-icons/hi';

const socials = [
  { icon: FaEnvelope,  label: 'Email',    value: 'manojbalaji216@gmail.com',       href: 'mailto:manojbalaji216@gmail.com' },
  { icon: FaGithub,   label: 'GitHub',   value: 'github.com/manojbalaji07',        href: 'https://github.com/manojbalaji07' },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/manojbalaji2005', href: 'https://linkedin.com/in/manojbalaji2005' },
];

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', message: '' });
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Get in touch</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">Contact Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-5" />
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            Have a project in mind, an opportunity, or just want to say hello? Drop me a message!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Let's build something great</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                Feel free to reach out — I'll get back to you as soon as possible!
              </p>
            </div>
            {socials.map(({ icon: Icon, label, value, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-white/8 rounded-2xl hover:border-blue-300 dark:hover:border-blue-500/40 hover:bg-blue-50 dark:hover:bg-gray-800 hover:-translate-y-0.5 transition-all group"
                whileHover={{ x: 4 }}
              >
                <div className="p-3 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 rounded-xl group-hover:bg-blue-100 dark:group-hover:bg-blue-500/20 transition-colors">
                  <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-0.5">{label}</p>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {sent ? (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center gap-4 p-14 bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-white/8 rounded-3xl text-center"
              >
                <div className="text-6xl">🎉</div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">Message Sent!</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Thanks for reaching out. I'll reply shortly!</p>
                <button onClick={() => setSent(false)} className="text-blue-600 dark:text-blue-400 text-sm hover:underline mt-1">
                  Send another
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-white/8 rounded-3xl p-8 flex flex-col gap-5 shadow-sm dark:shadow-none"
              >
                {[
                  { label: 'Name',  name: 'name',  type: 'text',  placeholder: 'Your name' },
                  { label: 'Email', name: 'email', type: 'email', placeholder: 'your@email.com' },
                ].map(({ label, name, type, placeholder }) => (
                  <div key={name}>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{label}</label>
                    <input
                      type={type} name={name} value={form[name]}
                      onChange={handleChange} required placeholder={placeholder}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-white/10
                                 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500
                                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange} required
                    rows={5} placeholder="Tell me about your project or opportunity..."
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-white/10
                               text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500
                               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  />
                </div>
                <motion.button
                  type="submit" disabled={loading}
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-blue-600 hover:bg-blue-500
                             disabled:opacity-60 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/25 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending…</>
                  ) : (
                    <><HiPaperAirplane className="w-5 h-5" /> Send Message</>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
