import { nanoid } from 'nanoid';
import notes from '../notes.js';

export const createNotes = (req, res) => {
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

export const getNotes = (req, res) => {
    return res.json({
        status: 'success',
        data: { notes }
    });
};

export const getNotesById = (req, res) => {
    const { id } = req.params;
    const note = notes.find((n) => n.id === id);

    if (note) {
        return res.json({
            status: 'success',
            data: { note }
        });
    }
    return res.status(404).json({
        status: 'fail',
        message: 'Catatan tidak di temukan'
    });
};

export const editNotesById = (req, res) => {
    const { id } = req.params;
    const { title, tags, body } = req.body;
    const updatedAt = new Date().toISOString();

    const index = notes.findIndex((n) => n.id === id);

    if (index !== -1) {
        notes[index] = { ...notes[index], title, tags, body, updatedAt };
        return res.json({
            status: 'success',
            message: 'Catatan berhasil diperbarui'
        });
    }
    return res.status(404).json({
        status: 'fail',
        message: 'Catatan Tidak Berhasil Diperbarui'
    });
};



export const deleteNotesById = (req, res) => {
    const { id } = req.params;
    const index = notes.findIndex((n) => n.id === id);

    if (index !== -1) {
        notes.splice(index, 1);

        return res.json({
            status:'success',
            message: 'Catatan berhasil di hapus'
        });
    }

    return res.status(404).json({
        status: 'fail',
        message:'Catatan Tidak berhasil untuk dihapus'
    });
};