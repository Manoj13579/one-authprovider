import mongoose from "mongoose";

const usersSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true, //remove empty spaces from beginning and last email
      unique: true,
    },
    password: {
      type: String,
    },
    refreshToken: {
      type: String,
    },
    role: {
      type: String,
      required: true,
      enum: ["user", "admin"],
      default: "user",
    }, 
    isVerified: {
      type: Boolean,
    },
    photo: {
      type: String,
    },
    verificationCode: String,
    verificationCodeExpiresAt: Date,

    verificationCodeAttempts: {
      type: Number,
      default: 0,
    },
    lockVerificationCodeUntil: Date,

    verificationResendAttempts: { type: Number, default: 0 }, // Tracking resend at
    lockVerificationResendUntil: Date,

    resetPasswordAttempts: { type: Number, default: 0 },
    lockresetPasswordUntil: Date,

    loginAttempts: { type: Number, default: 0 },
    lockLoginUntil: Date,
  },
  {
    timestamps: true,
  }
);

const Users = mongoose.model("Users", usersSchema);
export default Users;
