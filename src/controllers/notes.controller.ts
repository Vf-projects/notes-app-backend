import { Request, Response } from "express";
import { Note } from "../model/note.model.js";

// Get all notes
export const getNotes = async (req: Request, res: Response) => {
  const notes = await Note.find();
  res.json(notes);
};

// Create note
export const createNote = async (req: Request, res: Response) => {
  const { title, content } = req.body;
  if (!title || !content) return res.status(400).json({ message: "Title and content required" });
  const note = await Note.create({ title, content });
  res.status(201).json(note);
};

// Update note
export const updateNote = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const note = await Note.findByIdAndUpdate(id, { title, content }, { new: true });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json(note);
};

// Delete note
export const deleteNote = async (req: Request, res: Response) => {
  const { id } = req.params;
  const note = await Note.findByIdAndDelete(id);
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Note deleted" });
};