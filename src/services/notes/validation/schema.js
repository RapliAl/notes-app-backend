import Joi from 'joi';

export const schema = Joi.object({
    title : Joi.string().required(),
    body : Joi.string().required(),
    tags : Joi.array().items(Joi.string()).required(),
});

export const noteQuerySchema = Joi.object({
    title: Joi.string().empty()
});
// const createSchema = schema.tailor('create');
// const updateSchema = schema.tailor('update');

// export default { schema, createSchema, updateSchema };