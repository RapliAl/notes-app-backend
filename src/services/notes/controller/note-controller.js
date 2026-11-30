import { nanoid } from 'nanoid';
import notes from '../notes.js';
import response from '../../../utils/response.js';
import { InvariantError, NotFoundError } from '../../../exceptions/index.js';

export const createNotes = (req, res, next) => {
    const { title = 'untittled', tags, body } = req.body;
    const id = nanoid(16);
    const createdAt = new Date().toISOString();
    const updatedAt = createdAt;

    const newNotes = { title, tags, body, id, createdAt, updatedAt };
    notes.push(newNotes);

    const isSuccess = notes.filter((note) => note.id === id).length > 0;

    if (!isSuccess) {
        return next(new InvariantError('Catatan Gagal Ditemukan'));
    }

    return response(res, 201, 'Catatan Berhasil Ditemukan', { noteId : id });
};

export const getNotes = (req, res) => {
    const { title = '' } = req.query;


    if (title !== '') {
        const note = notes.filter((note) => note.title === title);

        return response(res, 200, 'success', { notes: note });
    }

    return response(res, 200, 'success', { notes });
};

export const getNotesById = (req, res, next) => {
    const { id } = req.params;
    const note = notes.find((n) => n.id === id);

    if (!note) {
        return next(new NotFoundError('Catatan Tidak Ditemukan'));
    }

    return response(res, 200, 'Catatan Sukses Ditampilkan', { note: note });
};

export const editNotesById = (req, res, next) => {
    const { id } = req.params;
    const { title, tags, body } = req.body;
    const updatedAt = new Date().toISOString();

    const index = notes.findIndex((n) => n.id === id);

    if (index === -1) {
        const status = res.status('500');
        return next(new NotFoundError('Catatan tidak bisa diEdit', status));
    }

    notes[index] = { ...notes[index], title, tags, body, updatedAt };
    return response(res, 200, 'Catatan Berhasil di Edit', notes[index]);
};



export const deleteNotesById = (req, res, next) => {
    const { id } = req.params;
    const index = notes.findIndex((n) => n.id === id);

    if (index === -1) {
        return next(new NotFoundError('Catatan Tidak Ditemukan'));
    }

    notes.splice(index, 1);
    return response(res, 200, 'Catatan Berhasil Di Hapus');
};