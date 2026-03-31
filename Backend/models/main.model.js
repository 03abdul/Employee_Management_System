import { model, Schema } from "mongoose";

const employeeSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: /\S+@\S+\.\S+/,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
    joinDate: {
      type: Date,
      required: true,
    },
  },
  {
    collection: "emsdb",
    timestamps: true,
  }
);

export default model("Employee", employeeSchema);
