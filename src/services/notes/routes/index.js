import express from 'express';
import { createNotes, editNotesById, getNotes, getNotesById, deleteNotesById } from '../controller/note-controller.js';

const router = express.Router();

router.post('/notes', createNotes);
router.get('/notes', getNotes);
router.get('/notes/:id', getNotesById);
router.put('/notes/:id', editNotesById);
router.delete('/notes/:id', deleteNotesById);

export default router;