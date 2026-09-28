import { nanoid } from 'nanoid';
import notes from './notes.js';

export const createNotes = (req, res, next) => {
  const { title = 'untittled', tags, body } = req.body;
  const id = nanoid(16);
  const createdAt = new Date().toISOString();
  const updatedAt = createdAt;

  const newNotes = { title, tags, body, id, createdAt, updatedAt };
  notes.push(newNotes);

  const isSuccess = notes.filter((note) => note.id === id).length > 0;

  if (isSuccess === true) {
    return res.status(201).json({
      status: 'success',
      message: 'Data Berhasil ditambahkan',
      data: { noteId: id }
    });
  }

  return res.status(500).json({
    status: 'fail',
    message: 'Catatan Gagal Ditambahkan'
  });
};