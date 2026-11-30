import express from 'express';
import { createNotes, editNotesById, getNotes, getNotesById, deleteNotesById } from '../controller/note-controller.js';
import { validate, noteValidateQuery } from '../../../middlewares/validate.js';
import { schema } from '../validation/schema.js';

const router = express.Router();

router.post('/notes', validate(schema), createNotes);
router.get('/notes', noteValidateQuery(schema), getNotes);
router.get('/notes/:id', getNotesById);
router.put('/notes/:id', validate(schema), editNotesById);
router.delete('/notes/:id', deleteNotesById);

export default router;

