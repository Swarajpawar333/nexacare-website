import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

interface LightboxModalProps {
  image: { src: string; title: string; subtitle: string } | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ image, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (image) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <div>
            <h3>{image.title}</h3>
            <p>{image.subtitle}</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close preview">
            <X size={20} />
          </button>
        </div>
        <div className="lightbox-image-wrap">
          <img src={image.src} alt={image.title} />
        </div>
      </div>
    </div>
  );
};

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    hospital: '',
    email: '',
    beds: '50-150 Beds',
    focus: 'Full 360° Hospital Suite',
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={resetAndClose} role="dialog" aria-modal="true">
      <div className="demo-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn float-close" onClick={resetAndClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <div className="section-pill" style={{ marginBottom: 12 }}>
              <Sparkles size={14} /> Personalized Walkthrough
            </div>
            <h3 className="demo-modal-title">Experience NexaCare 360 AI Live</h3>
            <p className="demo-modal-sub">
              Schedule a guided walkthrough of all 6 hospital dashboards, AI forecasting, and clinical
              automation tailored to your facility.
            </p>

            <form className="demo-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  Your Name
                  <input
                    type="text"
                    required
                    placeholder="Dr. Ananya Sharma"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </label>
                <label>
                  Hospital / Clinic Name
                  <input
                    type="text"
                    required
                    placeholder="City Multispecialty Hospital"
                    value={form.hospital}
                    onChange={(e) => setForm({ ...form, hospital: e.target.value })}
                  />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Work Email
                  <input
                    type="email"
                    required
                    placeholder="admin@hospital.org"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label>
                  Facility Capacity
                  <select
                    value={form.beds}
                    onChange={(e) => setForm({ ...form, beds: e.target.value })}
                  >
                    <option>Clinic / OPD Center</option>
                    <option>10-50 Beds</option>
                    <option>50-150 Beds</option>
                    <option>150-500+ Beds</option>
                  </select>
                </label>
              </div>
              <label>
                Primary Area of Interest
                <select
                  value={form.focus}
                  onChange={(e) => setForm({ ...form, focus: e.target.value })}
                >
                  <option>Full 360° Hospital Suite (All 6 Dashboards)</option>
                  <option>Hospital Admin &amp; Bed Management</option>
                  <option>Doctor &amp; Nurse Clinical Workspace</option>
                  <option>Pharmacy &amp; Inventory Control</option>
                  <option>Laboratory Automation &amp; PACS</option>
                  <option>Accountant &amp; AI Revenue Forecasting</option>
                </select>
              </label>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: 8 }}>
                Request Live Demo <ArrowRight size={18} />
              </button>
            </form>
          </>
        ) : (
          <div className="demo-success">
            <div className="success-icon-ring">
              <CheckCircle2 size={44} color="#10b981" />
            </div>
            <h3>Demo Request Confirmed!</h3>
            <p>
              Thank you, <strong>{form.name}</strong>. Our healthcare solution specialist will reach out
              to <strong>{form.email}</strong> with a personalized walkthrough for{' '}
              <strong>{form.hospital}</strong>.
            </p>
            <div className="demo-success-actions">
              <a
                href="https://nexacare360hms.netlify.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Open Live Web App Now <ArrowRight size={16} />
              </a>
              <button className="btn-secondary" onClick={resetAndClose}>
                Back to Website
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
