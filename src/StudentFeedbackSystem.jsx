import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// ─── Schemas per step ─────────────────────────────────────────────────────────
const step1Schema = yup.object({
  fullName: yup.string().min(3, "Name must be at least 3 characters").required("Full name is required"),
  studentId: yup.string().matches(/^[A-Z0-9]{6,10}$/, "Student ID must be 6–10 uppercase alphanumeric chars").required("Student ID is required"),
  email: yup.string().email("Enter a valid email address").required("Email is required"),
  department: yup.string().required("Please select a department"),
});

const step2Schema = yup.object({
  courseName: yup.string().min(3, "Course name must be at least 3 characters").required("Course name is required"),
  instructor: yup.string().min(2, "Instructor name too short").required("Instructor name is required"),
  semester: yup.string().required("Please select a semester"),
  rating: yup.number().min(1, "Please provide a rating").max(5).required("Rating is required"),
});

const step3Schema = yup.object({
  teachingQuality: yup.number().min(1, "Required").max(5).required("Required"),
  courseMaterial: yup.number().min(1, "Required").max(5).required("Required"),
  support: yup.number().min(1, "Required").max(5).required("Required"),
  comments: yup.string().min(20, "Please write at least 20 characters").max(500, "Maximum 500 characters").required("Comments are required"),
  recommend: yup.string().required("Please select an option"),
});

const schemas = [step1Schema, step2Schema, step3Schema];

const STEPS = [
  { label: "Student Info", icon: "👤" },
  { label: "Course Details", icon: "📚" },
  { label: "Feedback", icon: "✍️" },
  { label: "Done", icon: "🎉" },
];

const DEPARTMENTS = ["Computer Science", "Mathematics", "Physics", "Engineering", "Business", "Arts & Humanities", "Life Sciences", "Social Sciences"];
const SEMESTERS = ["Fall 2025", "Spring 2025", "Fall 2024", "Spring 2024"];

// ─── Sub-components ────────────────────────────────────────────────────────────
function FieldError({ message }) {
  if (!message) return null;
  return (
    <span style={{ color: "#ff6b6b", fontSize: "0.78rem", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
      <span>⚠</span> {message}
    </span>
  );
}

function InputField({ label, name, type = "text", placeholder, register, error, ...rest }) {
  const hasError = !!error;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "#a0b4c8", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name)}
        {...rest}
        style={{
          padding: "12px 16px",
          borderRadius: "10px",
          border: `1.5px solid ${hasError ? "#ff6b6b" : "#2a3a52"}`,
          background: hasError ? "rgba(255,107,107,0.05)" : "rgba(255,255,255,0.04)",
          color: "#e8f0fe",
          fontSize: "0.95rem",
          outline: "none",
          transition: "border-color 0.2s, box-shadow 0.2s",
          fontFamily: "'DM Sans', sans-serif",
          boxShadow: hasError ? "0 0 0 3px rgba(255,107,107,0.12)" : "none",
        }}
        onFocus={e => { e.target.style.borderColor = hasError ? "#ff6b6b" : "#4fc3f7"; e.target.style.boxShadow = `0 0 0 3px ${hasError ? "rgba(255,107,107,0.15)" : "rgba(79,195,247,0.15)"}`; }}
        onBlur={e => { e.target.style.borderColor = hasError ? "#ff6b6b" : "#2a3a52"; e.target.style.boxShadow = hasError ? "0 0 0 3px rgba(255,107,107,0.12)" : "none"; }}
      />
      <FieldError message={error?.message} />
    </div>
  );
}

function SelectField({ label, name, options, register, error }) {
  const hasError = !!error;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "#a0b4c8", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</label>
      <select
        {...register(name)}
        style={{
          padding: "12px 16px",
          borderRadius: "10px",
          border: `1.5px solid ${hasError ? "#ff6b6b" : "#2a3a52"}`,
          background: "#0f1c2e",
          color: "#e8f0fe",
          fontSize: "0.95rem",
          outline: "none",
          fontFamily: "'DM Sans', sans-serif",
          cursor: "pointer",
          appearance: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%234fc3f7' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 14px center",
          paddingRight: "36px",
        }}
      >
        <option value="">— Select —</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <FieldError message={error?.message} />
    </div>
  );
}

function StarRating({ label, name, control, error }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "#a0b4c8", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</label>
      <Controller
        name={name}
        control={control}
        defaultValue={0}
        render={({ field }) => (
          <div style={{ display: "flex", gap: "8px" }}>
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                onClick={() => field.onChange(star)}
                style={{
                  fontSize: "1.8rem",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "2px",
                  filter: field.value >= star ? "drop-shadow(0 0 6px #fbbf24)" : "grayscale(1) opacity(0.3)",
                  transform: field.value >= star ? "scale(1.1)" : "scale(1)",
                  transition: "all 0.15s ease",
                  lineHeight: 1,
                }}
              >
                ★
              </button>
            ))}
          </div>
        )}
      />
      <FieldError message={error?.message} />
    </div>
  );
}

function TextareaField({ label, name, placeholder, register, error, watch }) {
  const val = watch ? watch(name) || "" : "";
  const hasError = !!error;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "#a0b4c8", letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</label>
        <span style={{ fontSize: "0.75rem", color: val.length > 450 ? "#ff6b6b" : "#4a6080" }}>{val.length}/500</span>
      </div>
      <textarea
        placeholder={placeholder}
        rows={4}
        {...register(name)}
        style={{
          padding: "12px 16px",
          borderRadius: "10px",
          border: `1.5px solid ${hasError ? "#ff6b6b" : "#2a3a52"}`,
          background: hasError ? "rgba(255,107,107,0.05)" : "rgba(255,255,255,0.04)",
          color: "#e8f0fe",
          fontSize: "0.95rem",
          outline: "none",
          resize: "vertical",
          fontFamily: "'DM Sans', sans-serif",
          lineHeight: 1.6,
          minHeight: "110px",
        }}
      />
      <FieldError message={error?.message} />
    </div>
  );
}

// ─── Steps ─────────────────────────────────────────────────────────────────────
function Step1({ form }) {
  const { register, formState: { errors } } = form;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
        <InputField label="Full Name" name="fullName" placeholder="e.g. Arjun Kumar" register={register} error={errors.fullName} />
        <InputField label="Student ID" name="studentId" placeholder="e.g. CS20241" register={register} error={errors.studentId} />
      </div>
      <InputField label="Email Address" name="email" type="email" placeholder="student@university.edu" register={register} error={errors.email} />
      <SelectField label="Department" name="department" options={DEPARTMENTS} register={register} error={errors.department} />
    </div>
  );
}

function Step2({ form }) {
  const { register, control, formState: { errors } } = form;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <InputField label="Course Name" name="courseName" placeholder="e.g. Data Structures & Algorithms" register={register} error={errors.courseName} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
        <InputField label="Instructor Name" name="instructor" placeholder="e.g. Dr. Priya Nair" register={register} error={errors.instructor} />
        <SelectField label="Semester" name="semester" options={SEMESTERS} register={register} error={errors.semester} />
      </div>
      <StarRating label="Overall Course Rating" name="rating" control={control} error={errors.rating} />
    </div>
  );
}

function Step3({ form }) {
  const { register, control, watch, formState: { errors } } = form;
  const recommend = watch("recommend");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
        <StarRating label="Teaching Quality" name="teachingQuality" control={control} error={errors.teachingQuality} />
        <StarRating label="Course Material" name="courseMaterial" control={control} error={errors.courseMaterial} />
        <StarRating label="Student Support" name="support" control={control} error={errors.support} />
      </div>
      <TextareaField label="Your Comments" name="comments" placeholder="Share your experience with this course..." register={register} error={errors.comments} watch={watch} />
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label style={{ fontSize: "0.82rem", fontWeight: 600, color: "#a0b4c8", letterSpacing: "0.06em", textTransform: "uppercase" }}>Would you recommend this course?</label>
        <div style={{ display: "flex", gap: "12px" }}>
          {["Yes", "No", "Maybe"].map(opt => (
            <label key={opt} style={{
              display: "flex", alignItems: "center", gap: "8px", cursor: "pointer",
              padding: "10px 20px", borderRadius: "8px", border: `1.5px solid ${recommend === opt ? "#4fc3f7" : "#2a3a52"}`,
              background: recommend === opt ? "rgba(79,195,247,0.1)" : "transparent",
              color: recommend === opt ? "#4fc3f7" : "#a0b4c8",
              transition: "all 0.2s", fontWeight: recommend === opt ? 600 : 400, fontSize: "0.92rem",
            }}>
              <input type="radio" value={opt} {...register("recommend")} style={{ display: "none" }} />
              {opt === "Yes" ? "👍" : opt === "No" ? "👎" : "🤔"} {opt}
            </label>
          ))}
        </div>
        <FieldError message={errors.recommend?.message} />
      </div>
    </div>
  );
}

function SuccessScreen({ data }) {
  return (
    <div style={{ textAlign: "center", padding: "40px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
      <div style={{ fontSize: "5rem", animation: "bounceIn 0.6s ease", lineHeight: 1 }}>🎉</div>
      <div>
        <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#e8f0fe", margin: 0, fontFamily: "'Playfair Display', serif" }}>Feedback Submitted!</h2>
        <p style={{ color: "#a0b4c8", marginTop: "8px", fontSize: "1rem" }}>Thank you, <strong style={{ color: "#4fc3f7" }}>{data.fullName}</strong>. Your response has been recorded.</p>
      </div>
      <div style={{ background: "rgba(79,195,247,0.06)", border: "1px solid rgba(79,195,247,0.15)", borderRadius: "16px", padding: "24px", width: "100%", maxWidth: "420px", textAlign: "left" }}>
        <p style={{ color: "#a0b4c8", fontSize: "0.82rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "12px" }}>Submission Summary</p>
        {[
          ["Student", data.fullName],
          ["ID", data.studentId],
          ["Department", data.department],
          ["Course", data.courseName],
          ["Instructor", data.instructor],
          ["Overall Rating", "★".repeat(data.rating) + "☆".repeat(5 - data.rating)],
          ["Recommend?", data.recommend],
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "0.9rem" }}>
            <span style={{ color: "#607d9e" }}>{k}</span>
            <span style={{ color: "#e8f0fe", fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────────
export default function StudentFeedbackSystem() {
  const [step, setStep] = useState(0);
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({});

  const form = useForm({
    resolver: yupResolver(schemas[step] || step1Schema),
    mode: "onChange",
    defaultValues: formData,
  });

  const { handleSubmit, reset, formState: { errors, isValid, isDirty } } = form;

  // Sync defaultValues when step changes
  useEffect(() => {
    reset(formData);
  }, [step]);

  const onNext = handleSubmit((data) => {
    const merged = { ...formData, ...data };
    setFormData(merged);
    if (step === 2) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmittedData(merged);
        setStep(3);
      }, 1800);
    } else {
      setStep(s => s + 1);
    }
  });

  const onBack = () => {
    const current = form.getValues();
    setFormData(prev => ({ ...prev, ...current }));
    setStep(s => s - 1);
  };

  const progress = step < 3 ? ((step) / 3) * 100 : 100;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #060f1a; }
        @keyframes bounceIn {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        input::placeholder, textarea::placeholder { color: #3a5068; }
        select option { background: #0f1c2e; color: #e8f0fe; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a1628; }
        ::-webkit-scrollbar-thumb { background: #2a3a52; border-radius: 3px; }
      `}</style>

      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #060f1a 0%, #0a1628 50%, #060f1a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "'DM Sans', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background decoration */}
        <div style={{ position: "absolute", top: "-120px", right: "-120px", width: "420px", height: "420px", borderRadius: "50%", background: "radial-gradient(circle, rgba(79,195,247,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-80px", left: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{
          width: "100%",
          maxWidth: "680px",
          background: "rgba(15,28,46,0.95)",
          borderRadius: "24px",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(79,195,247,0.05) inset",
          overflow: "hidden",
          backdropFilter: "blur(20px)",
        }}>
          {/* Header */}
          <div style={{ padding: "32px 36px 0", background: "linear-gradient(180deg, rgba(79,195,247,0.04) 0%, transparent 100%)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px" }}>
              <div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(79,195,247,0.1)", border: "1px solid rgba(79,195,247,0.2)", borderRadius: "20px", padding: "4px 14px", marginBottom: "10px" }}>
                  <span style={{ fontSize: "0.7rem", color: "#4fc3f7", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Academic Portal</span>
                </div>
                <h1 style={{ fontSize: "1.7rem", fontWeight: 800, color: "#e8f0fe", fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }}>
                  Student Feedback
                </h1>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: "2rem" }}>{STEPS[step]?.icon}</span>
                <p style={{ fontSize: "0.75rem", color: "#607d9e", marginTop: "2px" }}>
                  {step < 3 ? `Step ${step + 1} of 3` : "Complete"}
                </p>
              </div>
            </div>

            {/* Step indicators */}
            <div style={{ display: "flex", gap: "0", marginBottom: "0" }}>
              {STEPS.slice(0, 4).map((s, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
                    {i > 0 && <div style={{ flex: 1, height: "2px", background: i <= step ? "linear-gradient(90deg, #4fc3f7, #4fc3f7)" : "#1a2c42", transition: "background 0.4s" }} />}
                    <div style={{
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: i < step ? "#4fc3f7" : i === step ? "linear-gradient(135deg, #4fc3f7, #1565c0)" : "#1a2c42",
                      border: `2px solid ${i <= step ? "#4fc3f7" : "#2a3a52"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: i < step ? "0.9rem" : "0.75rem",
                      color: i <= step ? "#060f1a" : "#3a5068",
                      fontWeight: 700, flexShrink: 0, transition: "all 0.4s",
                      boxShadow: i === step ? "0 0 16px rgba(79,195,247,0.4)" : "none",
                    }}>
                      {i < step ? "✓" : i + 1}
                    </div>
                    {i < 3 && <div style={{ flex: 1, height: "2px", background: i < step ? "#4fc3f7" : "#1a2c42", transition: "background 0.4s" }} />}
                  </div>
                  <span style={{ fontSize: "0.7rem", color: i === step ? "#4fc3f7" : "#3a5068", fontWeight: i === step ? 600 : 400, whiteSpace: "nowrap", letterSpacing: "0.02em" }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div style={{ height: "3px", background: "#1a2c42", borderRadius: "2px", marginTop: "16px" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #1565c0, #4fc3f7)", borderRadius: "2px", transition: "width 0.5s ease", boxShadow: "0 0 8px rgba(79,195,247,0.5)" }} />
            </div>
          </div>

          {/* Form body */}
          <div style={{ padding: "28px 36px 36px", animation: "fadeSlideIn 0.35s ease" }} key={step}>
            {step === 0 && <Step1 form={form} />}
            {step === 1 && <Step2 form={form} />}
            {step === 2 && <Step3 form={form} />}
            {step === 3 && <SuccessScreen data={submittedData} />}

            {/* Navigation */}
            {step < 3 && (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "28px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <button
                  type="button"
                  onClick={onBack}
                  disabled={step === 0}
                  style={{
                    padding: "12px 24px", borderRadius: "10px",
                    border: "1.5px solid #2a3a52", background: "transparent",
                    color: step === 0 ? "#2a3a52" : "#a0b4c8",
                    fontSize: "0.92rem", fontWeight: 600, cursor: step === 0 ? "not-allowed" : "pointer",
                    fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s",
                    display: "flex", alignItems: "center", gap: "8px",
                  }}
                >
                  ← Back
                </button>

                <button
                  type="button"
                  onClick={onNext}
                  disabled={isSubmitting}
                  style={{
                    padding: "12px 32px", borderRadius: "10px",
                    border: "none",
                    background: isSubmitting
                      ? "linear-gradient(90deg, #1565c0 25%, #4fc3f7 50%, #1565c0 75%)"
                      : "linear-gradient(135deg, #1565c0, #4fc3f7)",
                    backgroundSize: isSubmitting ? "200% 100%" : "auto",
                    animation: isSubmitting ? "shimmer 1.2s infinite" : "none",
                    color: "#fff", fontSize: "0.95rem", fontWeight: 700,
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    boxShadow: "0 4px 20px rgba(79,195,247,0.3)",
                    transition: "transform 0.15s, box-shadow 0.15s",
                    display: "flex", alignItems: "center", gap: "8px",
                    minWidth: "140px", justifyContent: "center",
                  }}
                  onMouseEnter={e => { if (!isSubmitting) { e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 6px 24px rgba(79,195,247,0.45)"; } }}
                  onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 4px 20px rgba(79,195,247,0.3)"; }}
                >
                  {isSubmitting ? "Submitting…" : step === 2 ? "Submit Feedback" : "Continue →"}
                </button>
              </div>
            )}

            {step === 3 && (
              <div style={{ textAlign: "center", marginTop: "12px" }}>
                <button
                  type="button"
                  onClick={() => { setStep(0); setFormData({}); setSubmittedData(null); reset({}); }}
                  style={{
                    padding: "12px 28px", borderRadius: "10px",
                    border: "1.5px solid rgba(79,195,247,0.3)",
                    background: "rgba(79,195,247,0.07)",
                    color: "#4fc3f7", fontSize: "0.92rem", fontWeight: 600,
                    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.2s",
                  }}
                >
                  Submit Another Response
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
