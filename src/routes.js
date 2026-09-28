import express from 'express';
import { createNotes } from './controller.js';

const router = express.Router();

router.post('/notes', createNotes);

export default router;