import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
  habitId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Habit",
  },
  date: {
    type: Date,
    required: true,
  },
  completed: {
    type: Boolean,
    required: true,
  },
  notes: {
    type: String,
    trim: true,
  },
  mood: {
    type: Number,
    min: 1,
    max: 5,
  },
});

const Progress = mongoose.model("Progress", progressSchema);

export default Progress;
