import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const { Schema } = mongoose;

const ROLES = ["aspirant", "student", "mentor", "hod", "admin", "user"];

/* ── Role-specific embedded schemas ── */
const StudentProfileSchema = new Schema({
  enrollmentNo: { type: String, index: true, sparse: true },
  college: String,
  year: String,
  branch: String,
  subjects: [{ type: Schema.Types.ObjectId, ref: "Subject" }],
  mentors: [{ type: Schema.Types.ObjectId, ref: "User" }],
  savedMCQs: [{ type: Schema.Types.ObjectId, ref: "MCQ" }],
});

const MentorProfileSchema = new Schema({
  departments: [{ type: Schema.Types.ObjectId, ref: "Department" }],
  subjects: [{ type: Schema.Types.ObjectId, ref: "Subject" }],
  qualifications: String,
  experienceYears: Number,
  mentees: [{ type: Schema.Types.ObjectId, ref: "User" }],
  bio: String,
});

const HodProfileSchema = new Schema({
  department: { type: Schema.Types.ObjectId, ref: "Department" },
  officeRoom: String,
  phone: String,
});

const AdminProfileSchema = new Schema({
  permissions: [{ type: String }],
});

/* ── Main User Schema ── */
const UserSchema = new Schema(
  { 
    _id: {type: String}, 
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
      index: true,
    },
    password: { type: String }, // hashed
    image: String,

    role: { type: String, enum: ROLES, default: "user" },

    bio: { type: String },
    contact: { type: String, unique: true, sparse: true, trim: true },

    socials: {
      facebook: String,
      github: String,
      linkedin: String,
      twitter: String,
    },

    badges: [{ type: String }],

    studentProfile: { type: StudentProfileSchema, default: {} },
    mentorProfile: { type: MentorProfileSchema, default: {} },
    hodProfile: { type: HodProfileSchema, default: {} },
    adminProfile: { type: AdminProfileSchema, default: {} },

    verifyToken: { type: String },
    verifyTokenExpiresAt: { type: Date },
    resetPasswordToken: { type: String },
    resetPasswordExpiresAt: { type: Date },

    provider: { type: String },
    providerId: { type: String },

    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },

    isAdministration: { type: Boolean, default: false },
    isAspirant: { type: Boolean, default: true },

    lastLoginAt: Date,
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform(doc, ret) {
        delete ret.password;
        delete ret.verifyToken;
        delete ret.resetPasswordToken;
        return ret;
      },
    },
  }
);

/* ── Hooks & instance methods ── */
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = function (candidatePassword) {
  if (!this.password) return false;
  return bcrypt.compare(candidatePassword, this.password);
};

UserSchema.methods.generateVerificationToken = function (expiresInMs = 24 * 60 * 60 * 1000) {
  const token = crypto.randomBytes(32).toString("hex");
  const hashed = crypto.createHash("sha256").update(token).digest("hex");
  this.verifyToken = hashed;
  this.verifyTokenExpiresAt = Date.now() + expiresInMs;
  return token;
};

UserSchema.methods.generatePasswordResetToken = function (expiresInMs = 60 * 60 * 1000) {
  const token = crypto.randomBytes(32).toString("hex");
  const hashed = crypto.createHash("sha256").update(token).digest("hex");
  this.resetPasswordToken = hashed;
  this.resetPasswordExpiresAt = Date.now() + expiresInMs;
  return token;
};

UserSchema.methods.hasRole = function (roles) {
  if (!Array.isArray(roles)) roles = [roles];
  return roles.includes(this.role);
};

UserSchema.methods.isMentorOfSubject = function (subjectId) {
  if (!this.mentorProfile?.subjects) return false;
  return this.mentorProfile.subjects.some((s) => s.toString() === subjectId.toString());
};

const User = mongoose.models.User || mongoose.model("User", UserSchema);
export default User;
