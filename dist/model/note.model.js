import mongoose, { Schema } from "mongoose";
const noteSchema = new Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
}, { timestamps: true } // auto adds createdAt & updatedAt
);
export const Note = mongoose.model("Note", noteSchema);
